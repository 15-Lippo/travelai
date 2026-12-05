export type TripPhoto = {
  url: string
  sourceUrl: string
  author: string
  license: string
  attribution: string
}

export type TripLocation = {
  cityEn: string
  countryEn: string
}

export type TripActivity = {
  time: string
  title: string
  place: string
  details: string
  duration: string
  gettingThere: string
  photoQuery?: string
  coordinates?: { lat: number; lng: number }
}

export type TripDay = {
  title: string
  theme: string
  activities: TripActivity[]
  photos?: TripPhoto[]
}

export type TripRestaurant = {
  name: string
  cuisine: string
  whyItFits: string
  priceLevel: string
  area: string
}

export type TripExcursion = {
  name: string
  description: string
  duration: string
  effort: string
}

export type TripPlan = {
  headline: string
  overview: string
  destinationFit: string
  bestTimeNote: string
  days: TripDay[]
  restaurants: TripRestaurant[]
  excursions: TripExcursion[]
  transportAdvice: string
  budgetNote: string
  budgetBreakdown: { category: string; estimate: string }[]
  travelEssentials?: {
    localTransport: string
    paymentAndCurrency: string
    connectivity: string
    safety: string
    accessibility: string
    bookAhead: string[]
  }
  location?: TripLocation
  cityPhoto?: TripPhoto | null
}

export function isTripPlan(value: unknown): value is TripPlan {
  if (typeof value !== 'object' || value === null) return false
  const candidate = value as { headline?: unknown; days?: unknown; restaurants?: unknown; excursions?: unknown }
  return typeof candidate.headline === 'string' && Array.isArray(candidate.days) && Array.isArray(candidate.restaurants) && Array.isArray(candidate.excursions)
}
