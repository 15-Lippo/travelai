import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

type TravelpayoutsPlace = {
  name?: string
  code?: string
  type?: string
  country_name?: string
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const term = (searchParams.get('term') ?? '').trim().slice(0, 80)
  const locale = searchParams.get('locale') === 'en' ? 'en' : 'it'
  if (term.length < 2) return NextResponse.json({ places: [] })

  try {
    const response = await fetch(
      `https://autocomplete.travelpayouts.com/places2?term=${encodeURIComponent(term)}&locale=${locale}&types[]=city`,
      {
        headers: { Accept: 'application/json' },
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(4000),
      },
    )
    if (!response.ok) return NextResponse.json({ places: [] }, { status: 502 })

    const data: unknown = await response.json()
    const cities = Array.isArray(data) ? (data as TravelpayoutsPlace[]) : []
    const places = cities
      .filter((item) => item.type === 'city' && item.name && item.code && item.country_name)
      .slice(0, 8)
      .map((item) => ({ name: item.name!, country: item.country_name!, iata: item.code! }))

    return NextResponse.json({ places }, { headers: { 'Cache-Control': 'public, max-age=86400' } })
  } catch {
    return NextResponse.json({ places: [] }, { status: 502 })
  }
}
