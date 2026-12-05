import { createGoogle } from '@ai-sdk/google'
import { generateText, Output } from 'ai'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { resolveLocale, translate, type Locale } from '@/lib/i18n'
import { findCityCenter, findPlacePhoto } from '@/lib/place-photos'
import { enrichDays } from '@/lib/trip-day-enrich'
import {
  classifyPlanError,
  daySchema,
  errorField,
  PLAN_MAX_RETRIES,
  PLAN_MODEL,
  PLAN_TIMEOUT_MS,
  planFailureResponse,
  truncatedPlanError,
} from '@/lib/vacation-plan-gemini'

export const runtime = 'nodejs'
export const maxDuration = 60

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
    // Extra items are trimmed here instead of rejecting the whole plan.
    days: chunks.flatMap((chunk) => chunk.days).map((day) => ({ ...day, activities: day.activities.slice(0, 3) })),
    travelEssentials: { ...first.travelEssentials, bookAhead: first.travelEssentials.bookAhead.slice(0, 5) },
    restaurants: dedupeByName(chunks.flatMap((chunk) => chunk.restaurants)).slice(0, 5),
    excursions: dedupeByName(chunks.flatMap((chunk) => chunk.excursions)).slice(0, 4),
    budgetBreakdown: Array.from(budgetByCategory.values()).slice(0, 7),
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
      // One more attempt when the answer does not match the schema and there is still time.
      const result = await requestChunk().catch((error: unknown) => {
        const name = error instanceof Error ? error.name : ''
        if (!/NoObjectGenerated|NoOutputGenerated/.test(name) || Date.now() - startedAt > PLAN_TIMEOUT_MS / 2) throw error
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
        throw truncatedPlanError()
      }
      return result.output as PlanChunk
    }))
    const output = mergePlanChunks(planChunks)
    const { location } = output
    const cityCenter = await findCityCenter(location.cityEn, location.countryEn).catch(() => null)
    const cityPhoto = await findPlacePhoto(`${location.cityEn}, ${location.countryEn}`, location.cityEn, cityCenter).catch(() => null)
    const days = await enrichDays(output.days, location, cityCenter, cityPhoto)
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
