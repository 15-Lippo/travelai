import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { AppShell } from '@/components/app-shell'
import { ExampleTripMap } from '@/components/example-trip-map'
import { getExampleTrip } from '@/lib/example-trips'

type ExamplePageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ExamplePageProps): Promise<Metadata> {
  const { slug } = await params
  const trip = getExampleTrip(slug)
  if (!trip) return {}
  return { title: `${trip.title} | travelAI`, description: trip.description }
}

export default async function ExampleTripPage({ params }: ExamplePageProps) {
  const { slug } = await params
  const trip = getExampleTrip(slug)
  if (!trip) notFound()

  return (
    <AppShell>
      <article className="flex flex-col gap-8">
        <header className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">
            Esempio · {trip.duration} · {trip.travelers}
          </p>
          <h1 className="font-serif text-3xl leading-tight text-balance text-foreground">{trip.title}</h1>
          <p className="text-base leading-relaxed text-muted-foreground">{trip.description}</p>
          <Link
            href="/#planner"
            className="self-start rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Personalizza questo viaggio
          </Link>
        </header>

        <ExampleTripMap places={trip.places} title={trip.title} />

        {trip.days.map((day, dayIndex) => (
          <section key={day.title} aria-labelledby={`day-${dayIndex}`} className="flex flex-col gap-3 border-t border-border pt-4">
            <h2 id={`day-${dayIndex}`} className="text-lg font-semibold text-foreground">
              Giorno {dayIndex + 1}: {day.title}
            </h2>
            <ol className="flex flex-col gap-3">
              {day.stops.map((stop) => (
                <li key={`${stop.time}-${stop.place}`} className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-foreground">
                    {stop.time} · {stop.place}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{stop.text}</p>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <p className="text-xs leading-relaxed text-muted-foreground">
          Esempio scritto a mano a scopo illustrativo. Orari, prezzi e disponibilità vanno verificati prima di prenotare.
        </p>
      </article>
    </AppShell>
  )
}
