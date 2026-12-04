import { toDdMm, type TripBrief } from '@/lib/trip-brief'

const TP_MARKER = '803017'
const TP_TRS = '599719'

export type PartnerId =
  | 'aviasales'
  | 'klook'
  | 'kkday'
  | 'kiwitaxi'
  | 'gettransfer'
  | 'localrent'
  | 'airalo'
  | 'airhelp'
  | 'hotels'

type PartnerConfig = {
  name: string
  category: string
  description: string
  /** tp.media campaign and partner IDs. Omit for direct links. */
  tracking?: { campaignId: string; partnerId: string }
  /** Used when the template needs a value the trip brief does not have. */
  genericUrl: string
  /**
   * Target URL, editable per partner. Placeholders: {origin_iata}, {destination_iata},
   * {depart_ddmm}, {return_ddmm}, {adults}, {destination}, {destination_en}, {country_slug}.
   * Values are URL-encoded automatically.
   */
  urlTemplate: string
}

export const partnerConfigs: Record<PartnerId, PartnerConfig> = {
  aviasales: {
    name: 'Aviasales',
    category: 'FLIGHTS',
    description: 'Search for flights to your destination.',
    tracking: { campaignId: '100', partnerId: '4114' },
    genericUrl: 'https://www.aviasales.com/',
    urlTemplate: 'https://www.aviasales.com/search/{origin_iata}{depart_ddmm}{destination_iata}{return_ddmm}{adults}',
  },
  klook: {
    name: 'Klook',
    category: 'ACTIVITIES & TOURS',
    description: 'Explore tours and activities for your trip.',
    tracking: { campaignId: '137', partnerId: '4110' },
    genericUrl: 'https://www.klook.com/',
    urlTemplate: 'https://www.klook.com/search/result/?query={destination_en}',
  },
  kkday: {
    name: 'KKday',
    category: 'LOCAL EXPERIENCES',
    description: 'Discover activities and local experiences.',
    tracking: { campaignId: '633', partnerId: '9074' },
    genericUrl: 'https://www.kkday.com/',
    urlTemplate: 'https://www.kkday.com/en-us/product/productlist?keyword={destination}',
  },
  kiwitaxi: {
    name: 'Kiwitaxi',
    category: 'AIRPORT TRANSFERS',
    description: 'Arrange an airport transfer.',
    tracking: { campaignId: '1', partnerId: '647' },
    genericUrl: 'https://kiwitaxi.com/en/',
    urlTemplate: 'https://kiwitaxi.com/en/search/?to={destination}',
  },
  gettransfer: {
    name: 'GetTransfer',
    category: 'CITY TRANSFERS',
    description: 'Explore private transfer options.',
    tracking: { campaignId: '147', partnerId: '4439' },
    genericUrl: 'https://gettransfer.com/en',
    urlTemplate: 'https://gettransfer.com/en?to={destination}',
  },
  localrent: {
    name: 'Localrent',
    category: 'CAR RENTAL',
    description: 'Explore car rental options at your destination.',
    tracking: { campaignId: '87', partnerId: '2043' },
    genericUrl: 'https://localrent.com/en',
    urlTemplate: 'https://localrent.com/en?location={destination}',
  },
  airalo: {
    name: 'Airalo',
    category: 'MOBILE DATA',
    description: 'Explore eSIM data plans before you travel.',
    tracking: { campaignId: '541', partnerId: '8310' },
    genericUrl: 'https://www.airalo.com/',
    urlTemplate: 'https://www.airalo.com/{country_slug}-esim',
  },
  airhelp: {
    name: 'AirHelp',
    category: 'FLIGHT SUPPORT',
    description: 'Find support for delayed or cancelled flights.',
    tracking: { campaignId: '120', partnerId: '9139' },
    genericUrl: 'https://www.airhelp.com/',
    urlTemplate: 'https://www.airhelp.com/?destination={destination}',
  },
  hotels: {
    name: 'Expedia',
    category: 'HOTELS & STAYS',
    description: 'Hotels & places to stay',
    genericUrl: 'https://www.expedia.com/',
    urlTemplate: (process.env.NEXT_PUBLIC_TP_HOTEL_URL ?? 'https://www.expedia.com/Hotel-Search?destination={destination}')
      .replaceAll('{query}', '{destination}'),
  },
}

export type ItineraryPlace = { cityEn: string; countryEn: string }

/**
 * Brief used for partner links. The itinerary's destination replaces the form's so links follow the plan.
 * Without an itinerary the destination is cleared, and every partner falls back to its generic page.
 */
export function partnerBrief(brief: TripBrief, itinerary: ItineraryPlace | null | undefined): TripBrief {
  if (!itinerary?.cityEn) return { ...brief, destination: null }

  return {
    ...brief,
    destination: {
      name: itinerary.cityEn,
      nameEn: itinerary.cityEn,
      country: itinerary.countryEn,
      countryEn: itinerary.countryEn,
      iata: brief.destination?.iata ?? '',
    },
  }
}

type TemplateValues = Record<string, string | number | null | undefined>

function toSlug(value: string | undefined) {
  return (value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Returns null when the template references a value that is missing, so the caller can use the generic link. */
function fillTemplate(template: string, values: TemplateValues) {
  let complete = true
  const filled = template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    const value = String(values[key] ?? '').trim()
    if (!value) {
      complete = false
      return ''
    }
    return encodeURIComponent(value)
  })

  return complete ? filled : null
}

/**
 * Builds the link for one partner. `subId` is appended to the tp.media marker
 * (for example 803017.itinerario) so clicks can be traced to the page section they came from.
 */
export function buildPartnerHref(partnerId: PartnerId, brief: TripBrief, subId: string) {
  const partner = partnerConfigs[partnerId]
  const { origin, destination } = brief

  const targetUrl = fillTemplate(partner.urlTemplate, {
    origin_iata: origin?.iata,
    destination_iata: destination?.iata,
    depart_ddmm: brief.departureDate ? toDdMm(brief.departureDate) : '',
    return_ddmm: brief.returnDate ? toDdMm(brief.returnDate) : '',
    adults: brief.travelers,
    destination: destination?.name,
    destination_en: destination?.nameEn ?? destination?.name,
    country_slug: toSlug(destination?.countryEn),
  }) ?? partner.genericUrl

  const href = partner.tracking
    ? `https://tp.media/r?campaign_id=${partner.tracking.campaignId}&marker=${TP_MARKER}.${subId}&p=${partner.tracking.partnerId}&trs=${TP_TRS}&u=${encodeURIComponent(targetUrl)}`
    : targetUrl

  if (process.env.NODE_ENV === 'development') {
    console.log('[v0] partner link', { partnerId, subId, href })
  }

  return href
}

export function buildAffiliateLinks(brief: TripBrief, subId: string): Record<PartnerId, string> {
  return Object.fromEntries(
    (Object.keys(partnerConfigs) as PartnerId[]).map((partnerId) => [partnerId, buildPartnerHref(partnerId, brief, subId)]),
  ) as Record<PartnerId, string>
}
