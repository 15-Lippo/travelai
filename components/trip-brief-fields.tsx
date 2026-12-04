'use client'

import { useState } from 'react'
import { CalendarDays, Compass, MapPin, Plane, Users } from 'lucide-react'
import { CityAutocomplete } from '@/components/city-autocomplete'
import { useLocale } from '@/components/locale-provider'
import { MAX_TRIP_DAYS, nextDayIsoDate, todayIsoDate, tripDurationDays, validateTripDates, type TripBrief } from '@/lib/trip-brief'

type TripBriefFieldsProps = {
  brief: TripBrief
  onChange: (changes: Partial<TripBrief>) => void
}

const travelerCounts = Array.from({ length: 12 }, (_, index) => index + 1)

export function TripBriefFields({ brief, onChange }: TripBriefFieldsProps) {
  const { t } = useLocale()
  const [today] = useState(todayIsoDate)
  const duration = tripDurationDays(brief)
  const dateError = brief.departureDate && brief.returnDate ? validateTripDates(brief) : null
  const returnMin = nextDayIsoDate(brief.departureDate || today)

  return (
    <>
      <div className="trip-route-grid">
        <CityAutocomplete
          id="departure-city"
          label={t('Departure city')}
          hint={t('Optional, for flight links')}
          placeholder={t('Search a city')}
          icon={<Plane size={14} />}
          value={brief.origin}
          onChange={(origin) => onChange({ origin })}
        />
        <CityAutocomplete
          id="destination-city"
          label={t('Destination')}
          placeholder={t('A city, region, or country')}
          icon={<MapPin size={14} />}
          required
          value={brief.destination}
          onChange={(destination) => onChange({ destination })}
        />
      </div>

      <div className="trip-dates-grid">
        <label className="premium-field">
          <span><CalendarDays size={14} /> {t('Outbound date')}</span>
          <input
            type="date"
            required
            min={today}
            value={brief.departureDate}
            aria-invalid={Boolean(dateError)}
            onChange={(event) => onChange({ departureDate: event.target.value })}
          />
        </label>
        <label className="premium-field">
          <span><CalendarDays size={14} /> {t('Return date')}</span>
          <input
            type="date"
            required
            min={returnMin}
            value={brief.returnDate}
            aria-invalid={Boolean(dateError)}
            onChange={(event) => onChange({ returnDate: event.target.value })}
          />
        </label>
        <div className="premium-field">
          <span><Compass size={14} /> {t('Duration')}</span>
          <output className="trip-duration-output" aria-live="polite">
            {duration === 0
              ? t('Set both dates')
              : duration === 1
                ? t('1 day')
                : t('{count} days', { count: duration })}
          </output>
        </div>
        <label className="premium-field">
          <span><Users size={14} /> {t('Number of travelers')}</span>
          <select value={brief.travelers} onChange={(event) => onChange({ travelers: Number(event.target.value) })}>
            {travelerCounts.map((count) => (
              <option key={count} value={count}>{count} {t(count === 1 ? 'traveler' : 'travelers')}</option>
            ))}
          </select>
        </label>
      </div>
      {dateError && <p className="trip-field-error" role="alert">{t(dateError, { max: MAX_TRIP_DAYS })}</p>}
    </>
  )
}
