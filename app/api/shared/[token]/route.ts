import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'

export const runtime = 'nodejs'

type RouteContext = { params: Promise<{ token: string }> }

/**
 * Public read-only view. Returns only the itinerary and the destination dates:
 * no owner, origin, traveler count, email, or the needs the user entered.
 */
export async function GET(_request: Request, { params }: RouteContext) {
  const { token } = await params
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) {
    return NextResponse.json({ error: 'This link is not available.' }, { status: 404 })
  }

  const [trip] = await db.select().from(savedTrip).where(eq(savedTrip.shareToken, token)).limit(1)
  if (!trip) return NextResponse.json({ error: 'This link is not available.' }, { status: 404 })

  const brief = trip.brief as { departureDate?: unknown; returnDate?: unknown }
  return NextResponse.json(
    {
      trip: {
        title: trip.title,
        destination: trip.destination,
        departureDate: typeof brief.departureDate === 'string' ? brief.departureDate : '',
        returnDate: typeof brief.returnDate === 'string' ? brief.returnDate : '',
        plan: trip.plan,
      },
    },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
