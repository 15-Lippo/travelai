import { NextResponse } from 'next/server'
import { z } from 'zod'

export const PLAN_MODEL = 'gemini-3.1-flash-lite'
export const PLAN_TIMEOUT_MS = 50_000
export const PLAN_MAX_RETRIES = 2

export const activitySchema = z.object({
  time: z.string(),
  title: z.string(),
  place: z.string(),
  details: z.string(),
  duration: z.string(),
  gettingThere: z.string(),
  photoQuery: z.string().describe('English Wikipedia article name of this exact place, then city and country, e.g. "Larnaca Salt Lake, Larnaca, Cyprus"'),
})
export const daySchema = z.object({ title: z.string(), theme: z.string(), activities: z.array(activitySchema).min(2).max(3) })

export type PlanFailureKind = 'quota' | 'timeout' | 'busy' | 'configuration' | 'truncated' | 'unknown'

export function errorField(error: unknown, field: 'statusCode' | 'finishReason') {
  return (error as Record<string, unknown> | null | undefined)?.[field]
}

export function truncatedPlanError() {
  const truncated = new Error('Plan output was truncated')
  truncated.name = 'TruncatedPlanError'
  return truncated
}

export function classifyPlanError(error: unknown): PlanFailureKind {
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

export function planFailureResponse(kind: PlanFailureKind, localized: (english: string, italian: string) => string) {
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
