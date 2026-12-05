import type { Metadata } from 'next'
import { redirect, notFound } from 'next/navigation'
import { and, eq } from 'drizzle-orm'
import { AffiliateCards } from '@/components/affiliate-cards'
import { AppShell } from '@/components/app-shell'
import { TripActions } from '@/components/trip-actions'
import { TripExtraLinks } from '@/components/trip-extra-links'
import { TripPlanView } from '@/components/trip-plan-view'
import { partnerBrief } from '@/lib/affiliate-links'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { parseStoredBrief } from '@/lib/trip-brief'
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

  const bookingBrief = partnerBrief(
    parseStoredBrief(trip.brief, trip.destination),
    plan.location ?? { cityEn: trip.destination, countryEn: '' },
  )

  return (
    <AppShell>
      <div className="flex flex-col gap-8">
        <TripActions tripId={trip.id} plan={plan} initialShareToken={trip.shareToken} />
        <TripPlanView plan={plan} tripId={trip.id} />
        <AffiliateCards brief={bookingBrief} />
        <TripExtraLinks brief={bookingBrief} />
      </div>
    </AppShell>
  )
}
