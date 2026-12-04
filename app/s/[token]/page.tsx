import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { eq } from 'drizzle-orm'
import { AppShell } from '@/components/app-shell'
import { TripPlanView } from '@/components/trip-plan-view'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { isTripPlan } from '@/lib/trip-plan'

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

const TOKEN_PATTERN = /^[A-Za-z0-9_-]{20,64}$/

/** Read-only view for a shared link: shows only the itinerary, never the owner, brief, or needs. */
export default async function SharedTripPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  if (!TOKEN_PATTERN.test(token)) notFound()

  const [trip] = await db.select().from(savedTrip).where(eq(savedTrip.shareToken, token)).limit(1)
  const plan = trip && isTripPlan(trip.plan) ? trip.plan : null
  if (!plan) notFound()

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <p className="text-sm text-muted-foreground">Itinerario condiviso con travelAI. Sola lettura.</p>
        <TripPlanView plan={plan} />
      </div>
    </AppShell>
  )
}
