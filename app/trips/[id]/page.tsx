import type { Metadata } from 'next'
import { redirect, notFound } from 'next/navigation'
import { and, eq } from 'drizzle-orm'
import { AppShell } from '@/components/app-shell'
import { TripActions } from '@/components/trip-actions'
import { TripPlanView } from '@/components/trip-plan-view'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { isTripPlan } from '@/lib/trip-plan'
import { getCurrentUserId } from '@/lib/trip-session'

export const metadata: Metadata = {
  title: 'Viaggio salvato | travelAI',
  robots: { index: false, follow: false },
}

export default async function SavedTripPage({ params }: { params: Promise<{ id: string }> }) {
  const userId = await getCurrentUserId()
  if (!userId) redirect('/sign-in')

  const { id } = await params
  const [trip] = await db
    .select()
    .from(savedTrip)
    .where(and(eq(savedTrip.id, id), eq(savedTrip.userId, userId)))
    .limit(1)
  const plan = trip && isTripPlan(trip.plan) ? trip.plan : null
  if (!trip || !plan) notFound()

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <TripActions tripId={trip.id} plan={plan} initialShareToken={trip.shareToken} />
        <TripPlanView plan={plan} />
      </div>
    </AppShell>
  )
}
