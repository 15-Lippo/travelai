import type { TripPhoto } from '@/lib/trip-plan'

const WIKIPEDIA_API = 'https://en.wikipedia.org/w/api.php'
const COMMONS_API = 'https://commons.wikimedia.org/w/api.php'
const USER_AGENT = 'TravelAI vacation planner/1.0 (place photo lookup)'
const SEARCH_LIMIT = 3
const MAX_DISTANCE_KM = 30
const EARTH_RADIUS_KM = 6371
const REQUEST_TIMEOUT_MS = 3000
const REVALIDATE_SECONDS = 86400

type Coordinates = { lat: number; lon: number }
type WikiPage = { title: string; index: number; coordinates: Coordinates | null; pageImage: string | null }
type JsonObject = Record<string, unknown>

function asObject(value: unknown): JsonObject | null {
  return typeof value === 'object' && value !== null ? (value as JsonObject) : null
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
}

function significantWords(value: string) {
  return normalize(value).split(' ').filter((word) => word.length > 2)
}

/** True when every significant word of the name appears in the title. */
function titleContains(title: string, words: string[]) {
  if (words.length === 0) return false
  const titleWords = new Set(significantWords(title))
  return words.every((word) => titleWords.has(word))
}

function distanceKm(from: Coordinates, to: Coordinates) {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180
  const deltaLat = toRadians(to.lat - from.lat)
  const deltaLon = toRadians(to.lon - from.lon)
  const a = Math.sin(deltaLat / 2) ** 2
    + Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(deltaLon / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

async function requestJson(url: URL): Promise<JsonObject | null> {
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': USER_AGENT },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
    return response.ok ? asObject(await response.json()) : null
  } catch {
    return null
  }
}

function apiPages(data: JsonObject | null): JsonObject[] {
  const pages = asObject(asObject(data?.query)?.pages)
  if (!pages) return []
  return Object.values(pages)
    .map(asObject)
    .filter((page): page is JsonObject => page !== null)
}

function toWikiPage(page: JsonObject): WikiPage | null {
  if (typeof page.title !== 'string') return null
  const firstCoordinate = Array.isArray(page.coordinates) ? asObject(page.coordinates[0]) : null
  const coordinates = typeof firstCoordinate?.lat === 'number' && typeof firstCoordinate?.lon === 'number'
    ? { lat: firstCoordinate.lat, lon: firstCoordinate.lon }
    : null

  return {
    title: page.title,
    index: typeof page.index === 'number' ? page.index : Number.MAX_SAFE_INTEGER,
    coordinates,
    pageImage: typeof page.pageimage === 'string' ? page.pageimage : null,
  }
}

async function searchWikipedia(query: string): Promise<WikiPage[]> {
  const url = new URL(WIKIPEDIA_API)
  url.search = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: query,
    gsrlimit: String(SEARCH_LIMIT),
    prop: 'pageimages|coordinates',
    piprop: 'thumbnail|name',
    pithumbsize: '1200',
  }).toString()

  return apiPages(await requestJson(url))
    .map(toWikiPage)
    .filter((page): page is WikiPage => page !== null)
    .sort((a, b) => a.index - b.index)
}

function metadataValue(metadata: JsonObject | null, key: string) {
  const value = asObject(metadata?.[key])?.value
  return typeof value === 'string' ? value.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim().slice(0, 180) : ''
}

/** Loads a Wikimedia Commons file with its author and license. Files without a license are rejected. */
async function fetchCommonsPhoto(fileName: string): Promise<TripPhoto | null> {
  const url = new URL(COMMONS_API)
  url.search = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    titles: `File:${fileName}`,
    prop: 'imageinfo',
    iiprop: 'url|extmetadata|mime',
    iiurlwidth: '1200',
  }).toString()

  const page = apiPages(await requestJson(url))[0]
  const imageInfo = page?.imageinfo
  const info = Array.isArray(imageInfo) ? asObject(imageInfo[0]) : null
  if (!info) return null

  const mime = typeof info.mime === 'string' ? info.mime : ''
  const imageUrl = typeof info.thumburl === 'string' ? info.thumburl : typeof info.url === 'string' ? info.url : ''
  const sourceUrl = typeof info.descriptionurl === 'string' ? info.descriptionurl : ''
  const metadata = asObject(info.extmetadata)
  const license = metadataValue(metadata, 'LicenseShortName')

  if (!mime.startsWith('image/') || mime === 'image/svg+xml' || !license) return null
  if (!imageUrl.startsWith('https://') || !sourceUrl.startsWith('https://commons.wikimedia.org/')) return null

  const author = metadataValue(metadata, 'Artist') || 'Unknown author'
  return { url: imageUrl, sourceUrl, author, license, attribution: `${author} · ${license}` }
}

/** Center of the city according to Wikipedia, used to check that a result lies in the right city. */
export async function findCityCenter(city: string, country: string): Promise<Coordinates | null> {
  const cityWords = significantWords(city)
  const pages = await searchWikipedia(`${city}, ${country}`)
  const match = pages.find((page) => page.coordinates && titleContains(page.title, cityWords))
  return match?.coordinates ?? null
}

/**
 * Photo for a place in a city. A result is accepted only when its title names the place and the city,
 * or when its article lies within MAX_DISTANCE_KM of the city center.
 */
export async function findPlacePhoto(query: string, city: string, cityCenter: Coordinates | null): Promise<TripPhoto | null> {
  const placeWords = significantWords(query.split(',')[0] ?? '')
  const cityWords = significantWords(city)
  if (placeWords.length === 0) return null

  for (const page of await searchWikipedia(query)) {
    if (!page.pageImage || !titleContains(page.title, placeWords)) continue

    const titleNamesCity = titleContains(page.title, cityWords)
    const nearCity = Boolean(cityCenter && page.coordinates && distanceKm(page.coordinates, cityCenter) <= MAX_DISTANCE_KM)
    if (!titleNamesCity && !nearCity) continue

    const photo = await fetchCommonsPhoto(page.pageImage)
    if (photo) return photo
  }

  return null
}

/** Coordinates of a place, accepted under the same title-or-distance rule as its photo. */
export async function findPlaceCoordinates(query: string, city: string, cityCenter: Coordinates | null): Promise<{ lat: number; lng: number } | null> {
  const placeWords = significantWords(query.split(',')[0] ?? '')
  const cityWords = significantWords(city)
  if (placeWords.length === 0) return null

  for (const page of await searchWikipedia(query)) {
    if (!page.coordinates || !titleContains(page.title, placeWords)) continue

    const titleNamesCity = titleContains(page.title, cityWords)
    const nearCity = Boolean(cityCenter && distanceKm(page.coordinates, cityCenter) <= MAX_DISTANCE_KM)
    if (titleNamesCity || nearCity) return { lat: page.coordinates.lat, lng: page.coordinates.lon }
  }

  return null
}

export function uniquePhotos(photos: (TripPhoto | null)[]): TripPhoto[] {
  const seenUrls = new Set<string>()
  const unique: TripPhoto[] = []
  for (const photo of photos) {
    if (!photo || seenUrls.has(photo.url)) continue
    seenUrls.add(photo.url)
    unique.push(photo)
  }
  return unique
}
