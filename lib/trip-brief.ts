export type Place = {
  name: string
  country: string
  iata: string
  nameEn?: string
  countryEn?: string
}

export type TripBrief = {
  origin: Place | null
  destination: Place | null
  departureDate: string
  returnDate: string
  travelers: number
}

export const emptyTripBrief: TripBrief = {
  origin: null,
  destination: null,
  departureDate: '',
  returnDate: '',
  travelers: 2,
}

export const MAX_TRIP_DAYS = 21

const DAY_MS = 24 * 60 * 60 * 1000

function parseIsoDate(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number)
  return Date.UTC(year, month - 1, day)
}

export function todayIsoDate() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

export function nextDayIsoDate(isoDate: string) {
  return new Date(parseIsoDate(isoDate) + DAY_MS).toISOString().slice(0, 10)
}

/** Inclusive number of days between the two dates; 0 when either date is missing or invalid. */
export function tripDurationDays({ departureDate, returnDate }: Pick<TripBrief, 'departureDate' | 'returnDate'>) {
  if (!departureDate || !returnDate) return 0
  const nights = Math.round((parseIsoDate(returnDate) - parseIsoDate(departureDate)) / DAY_MS)
  return nights > 0 ? nights + 1 : 0
}

/** Returns an English message key for translation, or null when the dates are valid. */
export function validateTripDates({ departureDate, returnDate }: Pick<TripBrief, 'departureDate' | 'returnDate'>) {
  if (!departureDate) return 'Choose your departure date.'
  if (!returnDate) return 'Choose your return date.'
  if (returnDate <= departureDate) return 'Return must be after departure.'
  if (tripDurationDays({ departureDate, returnDate }) > MAX_TRIP_DAYS) return 'Trips can last up to {max} days.'
  return null
}

/** Day and month as DDMM, the format used by flight search links. */
export function toDdMm(isoDate: string) {
  return `${isoDate.slice(8, 10)}${isoDate.slice(5, 7)}`
}

export function formatTripDates(departureDate: string, returnDate: string, locale: string) {
  if (!departureDate || !returnDate) return ''

  const format = (isoDate: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { timeZone: 'UTC', ...options }).format(parseIsoDate(isoDate))

  if (departureDate.slice(0, 7) === returnDate.slice(0, 7)) {
    return `${format(departureDate, { day: 'numeric' })}–${format(returnDate, { day: 'numeric' })} ${format(departureDate, { month: 'long' })}`
  }

  return `${format(departureDate, { day: 'numeric', month: 'short' })} – ${format(returnDate, { day: 'numeric', month: 'short' })}`
}

function isPlace(value: unknown): value is Place {
  if (typeof value !== 'object' || value === null) return false
  const place = value as Partial<Record<keyof Place, unknown>>
  return typeof place.name === 'string' && typeof place.country === 'string' && typeof place.iata === 'string'
}

/**
 * Restores the brief saved with a trip. Older saves kept only the dates,
 * so the trip's destination name stands in for the missing place.
 */
export function parseStoredBrief(value: unknown, fallbackDestination: string): TripBrief {
  const stored = (typeof value === 'object' && value !== null ? value : {}) as Partial<Record<keyof TripBrief, unknown>>
  const travelers = typeof stored.travelers === 'number' && Number.isInteger(stored.travelers) && stored.travelers > 0
    ? stored.travelers
    : emptyTripBrief.travelers

  return {
    origin: isPlace(stored.origin) ? stored.origin : null,
    destination: isPlace(stored.destination)
      ? stored.destination
      : fallbackDestination ? { name: fallbackDestination, country: '', iata: '' } : null,
    departureDate: typeof stored.departureDate === 'string' ? stored.departureDate : '',
    returnDate: typeof stored.returnDate === 'string' ? stored.returnDate : '',
    travelers,
  }
}
