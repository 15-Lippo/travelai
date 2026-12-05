import { assignDayPhotos, findCityCenter, findCityGallery, findPlaceCoordinates, findPlacePhoto } from '@/lib/place-photos'
import type { TripDay, TripLocation, TripPhoto } from '@/lib/trip-plan'

type CityCenter = Awaited<ReturnType<typeof findCityCenter>>
type DayInput = Pick<TripDay, 'title' | 'theme' | 'activities'>
type StopLookup = { photo: TripPhoto | null; coordinates: { lat: number; lng: number } | null }

// Wikimedia throttles bursts, so stops are looked up a few at a time within a fixed time budget.
const PHOTO_BUDGET_MS = 5_000
const PHOTO_CONCURRENCY = 4

export function findLocationCenter(location: TripLocation): Promise<CityCenter> {
  return findCityCenter(location.cityEn, location.countryEn).catch(() => null)
}

/**
 * Adds a photo and map coordinates to every stop, then gives each day photos that no other day uses.
 * Stops that are not looked up within the time budget, or whose lookup fails, are left without them.
 */
export async function enrichDays(
  days: DayInput[],
  location: TripLocation,
  cityCenter: CityCenter,
  cityPhoto: TripPhoto | null,
): Promise<TripDay[]> {
  const gallery = await findCityGallery(location.cityEn, location.countryEn).catch(() => [])
  const activities = days.flatMap((day) => day.activities)
  const lookups: (StopLookup | undefined)[] = []
  const deadline = Date.now() + PHOTO_BUDGET_MS
  let nextStop = 0

  await Promise.all(Array.from({ length: PHOTO_CONCURRENCY }, async () => {
    while (nextStop < activities.length && Date.now() < deadline) {
      const index = nextStop++
      const activity = activities[index]
      const query = activity.photoQuery || `${activity.place}, ${location.cityEn}, ${location.countryEn}`
      const [photo, coordinates] = await Promise.all([
        findPlacePhoto(query, location.cityEn, cityCenter).catch(() => null),
        findPlaceCoordinates(query, location.cityEn, cityCenter).catch(() => null),
      ])
      lookups[index] = { photo, coordinates }
    }
  }))

  let stop = 0
  const stopPhotos = days.map((day) => day.activities.map(() => lookups[stop++]?.photo ?? null))
  const dayPhotos = assignDayPhotos(stopPhotos, gallery, cityPhoto)
  console.info('[v0] day photos', { stops: activities.length, found: lookups.filter((lookup) => lookup?.photo).length, gallery: gallery.length })

  stop = 0
  return days.map((day, dayIndex) => ({
    ...day,
    activities: day.activities.map((activity) => {
      const lookup = lookups[stop++]
      return { ...activity, coordinates: lookup?.coordinates ?? undefined }
    }),
    photos: dayPhotos[dayIndex],
  }))
}

/** Enriches one day, used when a single day of a saved trip is regenerated. */
export async function enrichDay(
  day: DayInput,
  location: TripLocation,
  cityCenter: CityCenter,
  cityPhoto: TripPhoto | null,
): Promise<TripDay> {
  const [enriched] = await enrichDays([day], location, cityCenter, cityPhoto)
  return enriched
}
