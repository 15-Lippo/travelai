import { TripDayEditor } from '@/components/trip-day-editor'
import { TripDayMap } from '@/components/trip-day-map'
import type { TripPlan } from '@/lib/trip-plan'

const VENUE_CONFIRMATION = 'Da confermare con la struttura'

export function TripPlanView({ plan, tripId }: { plan: TripPlan; tripId?: string }) {
  return (
    <article className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <h1 className="font-serif text-3xl leading-tight text-balance text-foreground">{plan.headline}</h1>
        <p className="text-base leading-relaxed text-muted-foreground">{plan.overview}</p>
        {plan.destinationFit && <p className="text-sm leading-relaxed text-muted-foreground">{plan.destinationFit}</p>}
      </header>

      <section aria-labelledby="itinerary-heading" className="flex flex-col gap-6">
        <h2 id="itinerary-heading" className="font-serif text-2xl text-foreground">Itinerario</h2>
        {plan.days.map((day, index) => (
          <div key={`${day.title}-${index}`} className="flex flex-col gap-3 border-t border-border pt-4">
            <h3 className="text-lg font-semibold text-foreground">
              Giorno {index + 1}: {day.title}
            </h3>
            <p className="text-sm text-muted-foreground">{day.theme}</p>
            <TripDayMap dayTitle={day.title} activities={day.activities} />
            <ol className="flex flex-col gap-3">
              {day.activities.map((activity, activityIndex) => (
                <li key={`${activity.title}-${activityIndex}`} className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-foreground">
                    {activity.time} · {activity.title}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{activity.details}</p>
                  <p className="text-xs text-muted-foreground">
                    {activity.place} · {activity.duration} · {activity.gettingThere}
                  </p>
                </li>
              ))}
            </ol>
            {tripId && <TripDayEditor tripId={tripId} dayIndex={index} />}
          </div>
        ))}
      </section>

      {plan.restaurants.length > 0 && (
        <section aria-labelledby="restaurants-heading" className="flex flex-col gap-3">
          <h2 id="restaurants-heading" className="font-serif text-2xl text-foreground">Ristoranti</h2>
          <ul className="flex flex-col gap-3">
            {plan.restaurants.map((restaurant) => (
              <li key={restaurant.name} className="flex flex-col gap-1">
                <p className="font-medium text-foreground">
                  {restaurant.name} · {restaurant.cuisine}
                </p>
                <p className="text-sm text-muted-foreground">{restaurant.whyItFits}</p>
                <p className="text-xs text-muted-foreground">
                  {restaurant.area} · {restaurant.priceLevel}
                </p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground">
            Allergeni e opzioni dietetiche: {VENUE_CONFIRMATION}.
          </p>
        </section>
      )}

      {plan.excursions.length > 0 && (
        <section aria-labelledby="excursions-heading" className="flex flex-col gap-3">
          <h2 id="excursions-heading" className="font-serif text-2xl text-foreground">Escursioni</h2>
          <ul className="flex flex-col gap-3">
            {plan.excursions.map((excursion) => (
              <li key={excursion.name} className="flex flex-col gap-1">
                <p className="font-medium text-foreground">{excursion.name}</p>
                <p className="text-sm text-muted-foreground">{excursion.description}</p>
                <p className="text-xs text-muted-foreground">
                  {excursion.duration} · {excursion.effort}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {plan.travelEssentials && (
        <section aria-labelledby="essentials-heading" className="flex flex-col gap-3">
          <h2 id="essentials-heading" className="font-serif text-2xl text-foreground">Consigli pratici</h2>
          <dl className="flex flex-col gap-2 text-sm">
            <div>
              <dt className="font-medium text-foreground">Trasporti sul posto</dt>
              <dd className="text-muted-foreground">{plan.travelEssentials.localTransport}</dd>
            </div>
            <div>
              <dt className="font-medium text-foreground">Accessibilità</dt>
              <dd className="text-muted-foreground">
                {plan.travelEssentials.accessibility} <span className="font-medium">({VENUE_CONFIRMATION})</span>
              </dd>
            </div>
          </dl>
        </section>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        Prezzi, orari e disponibilità possono cambiare: verifica sempre con il fornitore prima di prenotare.
      </p>
    </article>
  )
}
