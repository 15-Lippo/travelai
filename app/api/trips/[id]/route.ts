import { randomBytes } from 'node:crypto'
import { and, eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { getCurrentUserId } from '@/lib/trip-session'

export const runtime = 'nodejs'

type RouteContext = { params: Promise<{ id: string }> }

/** Every query also filters by the signed-in user, so a trip id alone never grants access. */
export async function GET(_request: Request, { params }: RouteContext) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Sign in to open this trip.' }, { status: 401 })

  const { id } = await params
  const [trip] = await db
    .select()
    .from(savedTrip)
    .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
    .limit(1)
  if (!trip) return NextResponse.json({ error: 'Trip not found.' }, { status: 404 })

  return NextResponse.json(
    { trip: { id: trip.id, title: trip.title, destination: trip.destination, brief: trip.brief, plan: trip.plan, shareToken: trip.shareToken } },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

/** Turns the read-only share link on (new token) or off (token removed). */
export async function PATCH(request: Request, { params }: RouteContext) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Sign in to share this trip.' }, { status: 401 })

  const { id } = await params
  const body = await request.json().catch(() => null)
  const action = body?.action
  if (action !== 'share' && action !== 'revoke') {
    return NextResponse.json({ error: 'Unknown action.' }, { status: 400 })
  }

  const shareToken = action === 'share' ? randomBytes(24).toString('base64url') : null
  const updated = await db
    .update(savedTrip)
    .set({ shareToken, updatedAt: new Date() })
    .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
    .returning({ id: savedTrip.id })
  if (updated.length === 0) return NextResponse.json({ error: 'Trip not found.' }, { status: 404 })

  return NextResponse.json({ shareToken }, { headers: { 'Cache-Control': 'no-store' } })
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const userId = await getCurrentUserId()
  if (!userId) return NextResponse.json({ error: 'Sign in to delete this trip.' }, { status: 401 })

  const { id } = await params
  const deleted = await db
    .delete(savedTrip)
    .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
    .returning({ id: savedTrip.id })
  if (deleted.length === 0) return NextResponse.json({ error: 'Trip not found.' }, { status: 404 })

  return new NextResponse(null, { status: 204 })
}
