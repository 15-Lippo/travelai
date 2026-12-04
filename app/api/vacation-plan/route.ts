import { createGoogle } from '@ai-sdk/google'
import { generateText, Output } from 'ai'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { resolveLocale, translate, type Locale } from '@/lib/i18n'
import { assignDayPhotos, findCityCenter, findCityGallery, findPlacePhoto } from '@/lib/place-photos'

export const runtime = 'nodejs'
export const maxDuration = 60

const activitySchema = z.object({
  time: z.string(),
  title: z.string(),
  place: z.string(),
  details: z.string(),
  duration: z.string(),
  gettingThere: z.string(),
  photoQuery: z.string().describe('English Wikipedia article name of this exact place, then city and country, e.g. "Larnaca Salt Lake, Larnaca, Cyprus"'),
})
const daySchema = z.object({ title: z.string(), theme: z.string(), activities: z.array(activitySchema).min(1) })
const restaurantSchema = z.object({ name: z.string(), cuisine: z.string(), whyItFits: z.string(), priceLevel: z.string(), area: z.string() })
const excursionSchema = z.object({ name: z.string(), description: z.string(), duration: z.string(), effort: z.string() })
const travelEssentialsSchema = z.object({
  localTransport: z.string(),
  paymentAndCurrency: z.string(),
  connectivity: z.string(),
  safety: z.string(),
  accessibility: z.string(),
  bookAhead: z.array(z.string()).min(1),
})
const locationSchema = z.object({
  cityEn: z.string().describe('English name of the destination city or main area, e.g. "Larnaca"'),
  countryEn: z.string().describe('English name of the country, e.g. "Cyprus"'),
})
const planSchema = (duration: number) => z.object({
  headline: z.string(), overview: z.string(), destinationFit: z.string(), bestTimeNote: z.string(),
  location: locationSchema,
  days: z.array(daySchema).length(duration),
  restaurants: z.array(restaurantSchema).min(1),
  excursions: z.array(excursionSchema).min(1),
  stayAdvice: z.object({ area: z.string(), reason: z.string(), style: z.string() }),
  transportAdvice: z.string(),
  travelEssentials: travelEssentialsSchema,
  budgetBreakdown: z.array(z.object({ category: z.string(), estimate: z.string() })).min(1),
  budgetNote: z.string(),
})

export const NEED_FLAGS = ['stroller', 'young-children', 'older-travelers', 'reduced-mobility', 'few-walks', 'allergies-diet'] as const
export type NeedFlag = (typeof NEED_FLAGS)[number]

type PlanChunk = z.infer<ReturnType<typeof planSchema>>

function mergePlanChunks(chunks: PlanChunk[]): PlanChunk {
  const first = chunks[0]
  const dedupeByName = <T extends { name: string }>(items: T[]) => {
    const seen = new Set<string>()
    return items.filter((item) => {
      const key = item.name.trim().toLowerCase()
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }
  const budgetByCategory = new Map<string, { category: string; estimate: string }>()
  for (const item of chunks.flatMap((chunk) => chunk.budgetBreakdown)) {
    const key = item.category.trim().toLowerCase()
    if (key) budgetByCategory.set(key, item)
  }

  return {
    ...first,
    days: chunks.flatMap((chunk) => chunk.days).map((day) => ({ ...day, activities: day.activities.slice(0, 3) })),
    travelEssentials: { ...first.travelEssentials, bookAhead: first.travelEssentials.bookAhead.slice(0, 5) },
    restaurants: dedupeByName(chunks.flatMap((chunk) => chunk.restaurants)).slice(0, 5),
    excursions: dedupeByName(chunks.flatMap((chunk) => chunk.excursions)).slice(0, 4),
    budgetBreakdown: Array.from(budgetByCategory.values()).slice(0, 7),
  }
}

const PLAN_MODEL = 'gemini-3.1-flash-lite'
const PLAN_TIMEOUT_MS = 50_000
const PLAN_MAX_RETRIES = 2
const PHOTO_BUDGET_MS = 5_000
const PHOTO_CONCURRENCY = 4

type PlanFailureKind = 'quota' | 'timeout' | 'busy' | 'configuration' | 'truncated' | 'unknown'

function errorField(error: unknown, field: 'statusCode' | 'finishReason') {
  return (error as Record<string, unknown> | null | undefined)?.[field]
}

function classifyPlanError(error: unknown): PlanFailureKind {
  const name = error instanceof Error ? error.name : ''
  const message = error instanceof Error ? error.message : ''
  const statusCode = errorField(error, 'statusCode')
  if (name === 'TruncatedPlanError') return 'truncated'
  if (name === 'TimeoutError' || name === 'AbortError' || statusCode === 408 || statusCode === 504) return 'timeout'
  if (statusCode === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(message)) return 'quota'
  if (statusCode === 401 || statusCode === 403 || statusCode === 404 || /API_KEY_INVALID|API key not valid|unauthenticated|is not found/i.test(message)) return 'configuration'
  if (statusCode === 500 || statusCode === 503 || /overloaded|unavailable/i.test(message)) return 'busy'
  return 'unknown'
}

function planFailureResponse(kind: PlanFailureKind, localized: (english: string, italian: string) => string) {
  switch (kind) {
    case 'quota':
      return NextResponse.json({
        error: localized('Gemini free-tier quota reached. Please wait before trying again.', 'Hai raggiunto il limite gratuito di Gemini. Attendi prima di riprovare.'),
        helpUrl: 'https://ai.google.dev/gemini-api/docs/rate-limits',
      }, { status: 429 })
    case 'timeout':
      return NextResponse.json({
        error: localized('Creating the plan took too long. Try fewer days and try again.', 'La creazione dell’itinerario ha impiegato troppo tempo. Prova con meno giorni e riprova.'),
      }, { status: 504 })
    case 'busy':
      return NextResponse.json({
        error: localized('Gemini is busy right now. Please try again in a few minutes.', 'Gemini è occupato in questo momento. Riprova tra qualche minuto.'),
      }, { status: 503 })
    case 'configuration':
      return NextResponse.json({
        error: localized('The plan service is misconfigured. Check the Gemini API key and model access.', 'Il servizio itinerari non è configurato correttamente. Controlla la chiave API di Gemini e l’accesso al modello.'),
        helpUrl: 'https://aistudio.google.com/apikey',
      }, { status: 500 })
    case 'truncated':
      return NextResponse.json({
        error: localized('The plan was too long for one response. Try fewer days.', 'L’itinerario è risultato troppo lungo per una sola risposta. Prova con meno giorni.'),
      }, { status: 502 })
    case 'unknown':
      return NextResponse.json({
        error: localized('Gemini could not complete this vacation plan. Please try again.', 'Gemini non è riuscito a creare l’itinerario. Riprova.'),
      }, { status: 502 })
  }
}

export async function POST(request: Request) {
  let input: Record<string, unknown>
  try { input = await request.json() } catch { return NextResponse.json({ error: 'Please submit valid trip preferences.' }, { status: 400 }) }

  const locale = resolveLocale(typeof input.language === 'string' ? input.language : 'en')
  const localized = (english: string, italian: string) => locale === 'it' ? italian : locale === 'en' ? english : translate(locale, english)
  const responseLanguage = ({
    en: 'English', it: 'Italian', es: 'Spanish', fr: 'French', de: 'German',
    pt: 'Portuguese', zh: 'Simplified Chinese', ja: 'Japanese', ar: 'Arabic',
  } satisfies Record<Locale, string>)[locale]
  const destination = typeof input.destination === 'string' ? input.destination.trim().slice(0, 120) : ''
  const origin = typeof input.origin === 'string' ? input.origin.trim().slice(0, 120) : ''
  const requestedDuration = Number(input.duration)
  const duration = Number.isInteger(requestedDuration) && requestedDuration >= 2 && requestedDuration <= 21 ? requestedDuration : 5
  const travelers = Math.min(12, Math.max(1, Number(input.travelers) || 2))
  const budget = typeof input.budget === 'string' ? input.budget.slice(0, 40) : 'mid-range'
  const travelStyles = Array.isArray(input.travelStyles) ? input.travelStyles.filter((value): value is string => typeof value === 'string').slice(0, 8).map((value) => value.slice(0, 40)) : []
  const interests = Array.isArray(input.interests) ? input.interests.filter((value): value is string => typeof value === 'string').slice(0, 8).map((value) => value.slice(0, 60)) : []
  const dates = typeof input.dates === 'string' ? input.dates.slice(0, 80) : 'Flexible dates'
  const needs = typeof input.needs === 'string' ? input.needs.trim().slice(0, 400) : ''
  const needFlags = Array.isArray(input.needFlags)
    ? input.needFlags.filter((value): value is NeedFlag => (NEED_FLAGS as readonly string[]).includes(value as string))
    : []
  const hasHealthNeeds = needFlags.length > 0 || needs.length > 0
  if (hasHealthNeeds && input.healthConsent !== true) {
    return NextResponse.json({
      error: localized('Please confirm that your health-related details can be sent to Gemini.', 'Conferma che i dati sulla salute possono essere inviati a Gemini.'),
    }, { status: 400 })
  }
  const needLabels: Record<NeedFlag, string> = {
    'stroller': 'traveling with a stroller (step-free routes, fewer stairs, frequent rest stops)',
    'young-children': 'young children (shorter days, nap breaks, child-friendly stops)',
    'older-travelers': 'older travelers (gentler pace, seating breaks, limited steep climbs)',
    'reduced-mobility': 'reduced mobility (minimal walking, taxis or transit to the door, verify accessibility)',
    'few-walks': 'few walks (keep walking distances short, group stops by area)',
    'allergies-diet': 'allergies or dietary needs (flag restaurant choices that need confirmation)',
  }
  const needsGuidance = needFlags.length > 0
    ? `Traveler needs (sensitive health-related information, use it only to adapt pace and choices): ${needFlags.map((flag) => needLabels[flag]).join('; ')}. Adjust rest breaks, walking distances, and activity intensity. Never state that a venue is accessible, step-free, or allergen-safe; for any accessibility or allergen point, write "${localized('To be confirmed with the venue', 'Da confermare con la struttura')}".`
    : ''
  if (!destination) return NextResponse.json({ error: localized('Enter a destination to build your vacation plan.', 'Inserisci una destinazione per creare il tuo itinerario.') }, { status: 400 })
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({
      error: localized('Gemini API key is missing. Add a Google AI Studio key to use the free-tier model.', 'La chiave API di Gemini non è configurata. Aggiungi una chiave Google AI Studio per usare il modello gratuito.'),
      helpUrl: 'https://aistudio.google.com/apikey',
    }, { status: 503 })
  }

  try {
    const google = createGoogle({ apiKey: process.env.GEMINI_API_KEY })
    const chunkSizes = duration > 5
      ? Array.from({ length: Math.ceil(duration / 5) }, (_, index) => Math.min(5, duration - index * 5))
      : [duration]
    const planChunks = await Promise.all(chunkSizes.map(async (chunkDuration, chunkIndex) => {
      const firstDay = chunkIndex * 5 + 1
      const lastDay = firstDay + chunkDuration - 1
      const startedAt = Date.now()
      const deadline = AbortSignal.timeout(PLAN_TIMEOUT_MS)
      const requestChunk = () => generateText({
        model: google(PLAN_MODEL),
        output: Output.object({ schema: planSchema(chunkDuration), name: `vacation_plan_chunk_${chunkIndex + 1}` }),
        temperature: 0.55,
        maxOutputTokens: 12288,
        maxRetries: PLAN_MAX_RETRIES,
        abortSignal: deadline,
        prompt: `You are a meticulous independent AI travel planner. Create a coherent high-quality vacation for the traveler below. This request covers days ${firstDay}-${lastDay} of a ${duration}-day trip. Return exactly ${chunkDuration} itinerary days, in order, with 2-3 real, distinctive activities per day and sensible geographic grouping. Keep activity descriptions concise but useful, and make this segment feel like a continuation of the full trip rather than a separate vacation. All general advice, restaurants, excursions and the budget must be appropriate to the complete ${duration}-day trip. Name only real places and restaurants you are reasonably confident exist; do not claim live availability or fabricate opening hours, prices, transit timetables, or booking status. Restaurant recommendations must be recognizable real venues only when confident; otherwise make the name explicitly cuisine-and-area based. Explain why each choice fits. Include practical hotel-area advice, transport, and an estimated per-person budget appropriate to budget and the complete trip duration. Clearly label estimates and exclusions. Adapt to travelers, dates, interests, style and budget. ${needsGuidance} Mention reasonable assumptions briefly. For every activity, add gettingThere with practical, approximate advice for reaching that specific place from the previous stop. Do not invent route durations, live transit departures, exact fares, or service availability. State when advice is general and recommend checking a live map or official transit source. For travelEssentials, cover local transport options, payment/currency, connectivity, safety, accessibility, and 2-5 things worth booking ahead. Avoid unsupported destination-specific claims; say what the traveler should verify. Write the complete plan in polished, warm ${responseLanguage}. Preserve proper names of places and venues.\n\nTraveler preferences: ${JSON.stringify({ origin, destination, durationDays: duration, travelers, budget, travelStyles, interests, dates, additionalNeeds: needs })}`,
      })
      const result = await requestChunk().catch((error: unknown) => {
        const name = error instanceof Error ? error.name : ''
        const timeLeft = PLAN_TIMEOUT_MS - (Date.now() - startedAt)
        if (!/NoObjectGenerated|NoOutputGenerated/.test(name) || timeLeft < PLAN_TIMEOUT_MS / 2) throw error
        console.warn('[v0] vacation-plan invalid answer, retrying once', { chunk: chunkIndex + 1, errorName: name })
        return requestChunk()
      })
      console.info('[v0] vacation-plan chunk', {
        chunk: chunkIndex + 1,
        days: chunkDuration,
        model: PLAN_MODEL,
        durationMs: Date.now() - startedAt,
        finishReason: result.finishReason,
        outputTokens: result.usage?.outputTokens,
      })
      if (result.finishReason === 'length') {
        const truncated = new Error('Plan output was truncated')
        truncated.name = 'TruncatedPlanError'
        throw truncated
      }
      return result.output as PlanChunk
    }))
    const output = mergePlanChunks(planChunks)
    const { location } = output
    const cityCenter = await findCityCenter(location.cityEn, location.countryEn).catch(() => null)
    const cityPhoto = await findPlacePhoto(`${location.cityEn}, ${location.countryEn}`, location.cityEn, cityCenter).catch(() => null)
    const gallery = await findCityGallery(location.cityEn, location.countryEn).catch(() => [])
    // Wikimedia throttles bursts, so stops are looked up a few at a time within a fixed time budget.
    const activities = output.days.flatMap((day) => day.activities)
    const found: Awaited<ReturnType<typeof findPlacePhoto>>[] = activities.map(() => null)
    const photoDeadline = Date.now() + PHOTO_BUDGET_MS
    let next = 0
    await Promise.all(Array.from({ length: PHOTO_CONCURRENCY }, async () => {
      while (next < activities.length && Date.now() < photoDeadline) {
        const index = next++
        const activity = activities[index]
        found[index] = await findPlacePhoto(
          activity.photoQuery || `${activity.place}, ${location.cityEn}, ${location.countryEn}`,
          location.cityEn,
          cityCenter,
        ).catch(() => null)
      }
    }))
    let offset = 0
    const stopPhotos = output.days.map((day) => found.slice(offset, offset += day.activities.length))
    const dayPhotos = assignDayPhotos(stopPhotos, gallery, cityPhoto)
    const days = output.days.map((day, index) => ({ ...day, photos: dayPhotos[index] }))
    console.info('[v0] vacation-plan photos', { stops: activities.length, found: found.filter(Boolean).length, gallery: gallery.length })
    return NextResponse.json({ plan: { ...output, days, cityPhoto } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const kind = classifyPlanError(error)
    console.error('[v0] vacation-plan failed', {
      kind,
      model: PLAN_MODEL,
      errorName: error instanceof Error ? error.name : typeof error,
      statusCode: errorField(error, 'statusCode'),
      finishReason: errorField(error, 'finishReason'),
      message: error instanceof Error ? error.message.slice(0, 200) : '',
    })
    return planFailureResponse(kind, localized)
  }
}
