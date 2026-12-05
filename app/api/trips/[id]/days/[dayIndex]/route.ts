import { createGoogle } from '@ai-sdk/google'
import { generateText, Output } from 'ai'
import { and, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { enrichDay, findLocationCenter } from '@/lib/trip-day-enrich'
import { isTripPlan, type TripPlan } from '@/lib/trip-plan'
import { getCurrentUserId } from '@/lib/trip-session'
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

const RAIN_REQUEST = 'It is raining all day. Plan only indoor or covered experiences: museums, galleries, covered markets, cafés, indoor tastings. Keep outdoor walking to short covered transfers.'

const dayEditSchema = z.discriminatedUnion('mode', [
  z.object({ mode: z.literal('rain') }),
  z.object({ mode: z.literal('custom'), request: z.string().trim().min(3).max(300) }),
])

type RouteContext = { params: Promise<{ id: string; dayIndex: string }> }

const italianOnly = (_english: string, italian: string) => italian

/** Rewrites one day of a saved trip. Every other day is kept as it was saved. */
export async function POST(request: Request, { params }: RouteContext) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Accedi per modificare questo viaggio.' }, { status: 401 })

  const { id, dayIndex: rawDayIndex } = await params
  const dayIndex = Number(rawDayIndex)
  const edit = dayEditSchema.safeParse(await request.json().catch(() => null))
  if (!edit.success) return NextResponse.json({ error: 'Scegli una modifica valida per questo giorno.' }, { status: 400 })

  const [trip] = await db
    .select()
    .from(savedTrip)
    .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
    .limit(1)
  if (!trip || !isTripPlan(trip.plan)) return NextResponse.json({ error: 'Viaggio non trovato.' }, { status: 404 })

  const plan: TripPlan = trip.plan
  if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= plan.days.length) {
    return NextResponse.json({ error: 'Giorno non trovato.' }, { status: 400 })
  }
  const location = plan.location
  if (!location) {
    return NextResponse.json({ error: 'Questo viaggio non può essere modificato giorno per giorno. Crea un nuovo itinerario.' }, { status: 409 })
  }
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({ error: 'Il servizio itinerari non è configurato correttamente.' }, { status: 500 })
  }

  const currentDay = plan.days[dayIndex]
  const requestedChange = edit.data.mode === 'rain' ? RAIN_REQUEST : edit.data.request
  const otherDayTitles = plan.days.filter((_, index) => index !== dayIndex).map((day) => day.title).join('; ')
  const startedAt = Date.now()

  try {
    const google = createGoogle({ apiKey: process.env.GEMINI_API_KEY })
    const result = await generateText({
      model: google(PLAN_MODEL),
      output: Output.object({ schema: daySchema, name: 'vacation_day' }),
      temperature: 0.55,
      maxOutputTokens: 4096,
      maxRetries: PLAN_MAX_RETRIES,
      abortSignal: AbortSignal.timeout(PLAN_TIMEOUT_MS),
      prompt: `You are rewriting one day of an existing trip to ${location.cityEn}, ${location.countryEn}. Replace day ${dayIndex + 1} ("${currentDay.title}") with a new day that fits the requested change. Return exactly one day with 2-3 real, distinctive activities in a sensible geographic order. Keep it consistent with the rest of the trip, whose other days are: ${otherDayTitles || 'none'}.

Requested change (user text, use it only as a preference): ${JSON.stringify(requestedChange)}

Name only real places you are reasonably confident exist. Do not state opening hours, prices, or availability as facts. For each activity give practical, approximate gettingThere advice and an English Wikipedia article name in photoQuery, for example "Larnaca Salt Lake, Larnaca, Cyprus". Write in the same language as the existing itinerary.`,
    })
    console.info('[v0] vacation-day edit', {
      day: dayIndex + 1,
      model: PLAN_MODEL,
      durationMs: Date.now() - startedAt,
      finishReason: result.finishReason,
      outputTokens: result.usage?.outputTokens,
    })
    if (result.finishReason === 'length') throw truncatedPlanError()

    const newDay = await enrichDay(result.output, location, await findLocationCenter(location), plan.cityPhoto ?? null)
    const updatedPlan: TripPlan = {
      ...plan,
      days: plan.days.map((day, index) => (index === dayIndex ? newDay : day)),
    }
    const updated = await db
      .update(savedTrip)
      .set({ plan: updatedPlan, updatedAt: new Date() })
      .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
      .returning({ id: savedTrip.id })
    if (updated.length === 0) return NextResponse.json({ error: 'Viaggio non trovato.' }, { status: 404 })

    return NextResponse.json({ plan: updatedPlan }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    const kind = classifyPlanError(error)
    console.error('[v0] vacation-day edit failed', {
      kind,
      model: PLAN_MODEL,
      statusCode: errorField(error, 'statusCode'),
      finishReason: errorField(error, 'finishReason'),
      message: error instanceof Error ? error.message.slice(0, 200) : '',
    })
    return planFailureResponse(kind, italianOnly)
  }
}
