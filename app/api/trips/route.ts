import { randomUUID } from 'node:crypto'
import { desc, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { getCurrentUserId } from '@/lib/trip-session'

export const runtime = 'nodejs'

const MAX_PAYLOAD_CHARACTERS = 200_000

export async function GET() {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Sign in to see your trips.' }, { status: 401 })

  const trips = await db
    .select({
      id: savedTrip.id,
      title: savedTrip.title,
      destination: savedTrip.destination,
      createdAt: savedTrip.createdAt,
      shared: savedTrip.shareToken,
    })
    .from(savedTrip)
    .where(eq(savedTrip.userId, userId))
    .orderBy(desc(savedTrip.createdAt))

  return NextResponse.json(
    { trips: trips.map(({ shared, ...trip }) => ({ ...trip, isShared: Boolean(shared) })) },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function POST(request: Request) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Sign in to save your trip.' }, { status: 401 })

  const body = await request.text()
  if (body.length > MAX_PAYLOAD_CHARACTERS) {
    return NextResponse.json({ error: 'This trip is too large to save.' }, { status: 413 })
  }

  let input: { brief?: unknown; plan?: unknown; destination?: unknown }
  try {
    input = JSON.parse(body)
  } catch {
    return NextResponse.json({ error: 'Invalid trip data.' }, { status: 400 })
  }

  const plan = input.plan as { headline?: unknown; days?: unknown } | undefined
  const destination = typeof input.destination === 'string' ? input.destination.trim().slice(0, 120) : ''
  if (!plan || typeof plan !== 'object' || !Array.isArray(plan.days) || !destination || typeof input.brief !== 'object' || input.brief === null) {
    return NextResponse.json({ error: 'Invalid trip data.' }, { status: 400 })
  }

  const title = typeof plan.headline === 'string' && plan.headline.trim() ? plan.headline.trim().slice(0, 160) : destination
  const id = randomUUID()
  await db.insert(savedTrip).values({
    id,
    userId,
    title,
    destination,
    brief: input.brief as Record<string, unknown>,
    plan: plan as Record<string, unknown>,
  })

  return NextResponse.json({ id }, { status: 201, headers: { 'Cache-Control': 'no-store' } })
}
