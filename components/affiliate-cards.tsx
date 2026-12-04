'use client'

import { ArrowRight, CarFront, Compass, Hotel, Plane, type LucideIcon } from 'lucide-react'
import { useLocale } from '@/components/locale-provider'
import { buildPartnerHref, type PartnerId } from '@/lib/affiliate-links'
import { formatTripDates, type TripBrief } from '@/lib/trip-brief'

const ITINERARY_SUB_ID = 'itinerario'

type BookingCard = {
  partnerId: PartnerId
  Icon: LucideIcon
  title: string
  detail: string
}

export function AffiliateCards({ brief }: { brief: TripBrief }) {
  const { locale, t } = useLocale()
  const destination = brief.destination?.name ?? ''
  const origin = brief.origin?.name ?? ''
  const route = origin ? `${origin} → ${destination}` : ''
  const dates = formatTripDates(brief.departureDate, brief.returnDate, locale)

  const cards: BookingCard[] = [
    {
      partnerId: 'aviasales',
      Icon: Plane,
      title: route
        ? t('Flights {route}, {dates}', { route, dates })
        : t('Search flights to {destination}', { destination }),
      detail: t('Compare flights and prices'),
    },
    {
      partnerId: 'hotels',
      Icon: Hotel,
      title: t('Stays in {destination}', { destination }),
      detail: dates,
    },
    {
      partnerId: 'klook',
      Icon: Compass,
      title: t('Activities in {destination}', { destination }),
      detail: t('Tours and experiences'),
    },
    {
      partnerId: 'kiwitaxi',
      Icon: CarFront,
      title: route
        ? t('Transfers {route}', { route })
        : t('Transfers in {destination}', { destination }),
      detail: t('Airport and city transfers'),
    },
  ]

  return (
    <section className="trip-booking" id="booking" aria-labelledby="booking-title">
      <div className="trip-booking-heading">
        <span className="section-step">{t("03 / WHEN YOU'RE READY")}</span>
        <h3 id="booking-title">{t('Bring the plan to life.')}</h3>
      </div>

      <ul className="trip-booking-grid">
        {cards.map(({ partnerId, Icon, title, detail }) => (
          <li key={partnerId}>
            <a
              className="trip-booking-card"
              href={buildPartnerHref(partnerId, brief, ITINERARY_SUB_ID)}
              target="_blank"
              rel="sponsored noopener"
            >
              <span className="trip-booking-icon"><Icon size={18} aria-hidden="true" /></span>
              <span className="trip-booking-copy">
                <strong>{title}</strong>
                <small>{detail}</small>
              </span>
              <ArrowRight size={15} aria-hidden="true" />
              <span className="sr-only">{t('Opens in a new tab')}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="trip-affiliate-disclosure">{t('Affiliate disclosure')}</p>
    </section>
  )
}
