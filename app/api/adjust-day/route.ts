import { createGoogle } from '@ai-sdk/google'
import { generateText, Output } from 'ai'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { resolveLocale, type Locale } from '@/lib/i18n'
import { findCityCenter, findPlacePhoto } from '@/lib/place-photos'
import type { TripPhoto } from '@/lib/trip-plan'

export const runtime = 'nodejs'
export const maxDuration = 45

const MODEL = 'gemini-3.1-flash-lite'
const TIMEOUT_MS = 30_000

const GOALS = {
  rain: 'It is raining: replace outdoor stops with real indoor places, and keep transfers short.',
  easier: 'Make the day less tiring: fewer or closer stops, more breaks, little walking.',
  cheaper: 'Spend less: prefer free or low-cost real places and simple food options. Do not state exact prices.',
  different: 'Propose different activities from the current ones, matching the same traveler.',
} as const

const NEEDS: Record<string, string> = {
  'stroller': 'traveling with a stroller',
  'young-children': 'young children',
  'older-travelers': 'older travelers',
  'reduced-mobility': 'reduced mobility',
  'few-walks': 'short walking distances',
  'allergies-diet': 'allergies or dietary needs',
}

const daySchema = z.object({
  title: z.string(),
  theme: z.string(),
  activities: z.array(z.object({
    time: z.string(),
    title: z.string(),
    place: z.string(),
    details: z.string(),
    duration: z.string(),
    gettingThere: z.string(),
    photoQuery: z.string().describe('English Wikipedia article name of this exact place, then city and country'),
  })).min(1),
})

const LANGUAGES: Record<Locale, string> = {
  en: 'English', it: 'Italian', es: 'Spanish', fr: 'French', de: 'German',
  pt: 'Portuguese', zh: 'Simplified Chinese', ja: 'Japanese', ar: 'Arabic',
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function textList(value: unknown, count: number, max: number) {
  return Array.isArray(value) ? value.slice(0, count).map((item) => text(item, max)).filter(Boolean) : []
}

export async function POST(request: Request) {
  let input: Record<string, unknown>
  try { input = await request.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }

  const locale = resolveLocale(text(input.language, 5) || 'en')
  const message = (english: string, italian: string) => locale === 'it' ? italian : english
  const fail = (status: number, english: string, italian: string) => NextResponse.json({ error: message(english, italian) }, { status })

  const goal = text(input.goal, 20)
  const destination = text(input.destination, 120)
  const cityEn = text(input.cityEn, 80)
  const countryEn = text(input.countryEn, 80)
  const day = (typeof input.day === 'object' && input.day !== null ? input.day : {}) as Record<string, unknown>
  const current = Array.isArray(day.activities)
    ? day.activities.slice(0, 4).map((item) => text((item as Record<string, unknown> | null)?.place, 120)).filter(Boolean)
    : []
  if (!Object.hasOwn(GOALS, goal) || !destination || current.length === 0) {
    return fail(400, 'This day cannot be changed.', 'Non è possibile modificare questo giorno.')
  }

  const needFlags = textList(input.needFlags, 6, 30).filter((flag) => Object.hasOwn(NEEDS, flag))
  const needs = text(input.needs, 400)
  if ((needFlags.length > 0 || needs) && input.healthConsent !== true) {
    return fail(400, 'Please confirm that your health-related details can be sent to Gemini.', 'Conferma che i dati sulla salute possono essere inviati a Gemini.')
  }
  if (!process.env.GEMINI_API_KEY) return fail(503, 'The service is not configured.', 'Il servizio non è configurato.')

  try {
    const google = createGoogle({ apiKey: process.env.GEMINI_API_KEY })
    const result = await generateText({
      model: google(MODEL),
      output: Output.object({ schema: daySchema, name: 'adjusted_day' }),
      temperature: 0.6,
      maxOutputTokens: 4096,
      maxRetries: 1,
      abortSignal: AbortSignal.timeout(TIMEOUT_MS),
      prompt: `You are a careful travel planner. Rewrite ONE day of a trip. Goal: ${GOALS[goal as keyof typeof GOALS]} Return 2-3 activities. Name only real places you are confident exist. Never invent opening hours, prices, timetables or availability. Never state that a venue is accessible, step-free or allergen-safe; say it must be confirmed with the venue. Do not repeat places used on other days. Write in warm ${LANGUAGES[locale]}, preserving proper names.\n\nData: ${JSON.stringify({ destination, currentDay: { title: text(day.title, 160), places: current }, usedOnOtherDays: textList(input.otherPlaces, 60, 120), travelers: Number(input.travelers) || 2, budget: text(input.budget, 40), styles: textList(input.travelStyles, 8, 40), interests: textList(input.interests, 8, 60), needs: needFlags.map((flag) => NEEDS[flag]), additionalNeeds: needs })}`,
    })
    const output = result.output as z.infer<typeof daySchema>
    const activities = output.activities.slice(0, 3)

    const used = new Set(textList(input.usedPhotos, 80, 600))
    let photos: TripPhoto[] = []
    if (cityEn) {
      const center = await findCityCenter(cityEn, countryEn).catch(() => null)
      const found = await Promise.all(activities.map((activity) => findPlacePhoto(activity.photoQuery, cityEn, center).catch(() => null)))
      photos = found.filter((photo): photo is TripPhoto => photo !== null && !used.has(photo.url))
    }

    return NextResponse.json({ day: { ...output, activities, photos } }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('[v0] adjust-day failed', { goal, errorName: error instanceof Error ? error.name : typeof error, message: error instanceof Error ? error.message.slice(0, 200) : '' })
    return fail(502, 'This day could not be changed. Please try again shortly.', 'Non è stato possibile modificare il giorno. Riprova tra poco.')
  }
}
