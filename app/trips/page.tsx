import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { desc, eq } from 'drizzle-orm'
import { AppShell } from '@/components/app-shell'
import { db } from '@/lib/db'
import { savedTrip } from '@/lib/db/schema'
import { getCurrentUserId } from '@/lib/trip-session'

export const metadata: Metadata = {
  title: 'I miei viaggi | travelAI',
  robots: { index: false, follow: false },
}

export default async function MyTripsPage() {
  const userId = await getCurrentUserId()
  if (!userId) redirect('/sign-in')

  const trips = await db
    .select({ id: savedTrip.id, title: savedTrip.title, destination: savedTrip.destination, createdAt: savedTrip.createdAt })
    .from(savedTrip)
    .where(eq(savedTrip.userId, userId))
    .orderBy(desc(savedTrip.createdAt))

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <h1 className="font-serif text-3xl text-foreground">I miei viaggi</h1>
        {trips.length === 0 ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            Non hai ancora salvato nessun viaggio. Creane uno dalla <Link className="underline" href="/">home</Link>.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-border rounded-lg border border-border">
            {trips.map((trip) => (
              <li key={trip.id}>
                <Link href={`/trips/${trip.id}`} className="flex flex-col gap-1 p-4 hover:bg-muted">
                  <span className="font-medium text-foreground">{trip.title}</span>
                  <span className="text-sm text-muted-foreground">
                    {trip.destination} · salvato il{' '}
                    {new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', year: 'numeric' }).format(trip.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppShell>
  )
}
