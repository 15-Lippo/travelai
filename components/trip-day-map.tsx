'use client'

import dynamic from 'next/dynamic'
import type { TripActivity } from '@/lib/trip-plan'

const TripDayLeaflet = dynamic(() => import('@/components/trip-day-leaflet'), {
  ssr: false,
  loading: () => <div className="h-64 w-full animate-pulse rounded-lg bg-muted" aria-hidden="true" />,
})

export function TripDayMap({ dayTitle, activities }: { dayTitle: string; activities: TripActivity[] }) {
  const stops = activities.flatMap((activity) =>
    activity.coordinates ? [{ name: activity.title, lat: activity.coordinates.lat, lng: activity.coordinates.lng }] : [],
  )
  if (stops.length === 0) return null

  return <TripDayLeaflet key={JSON.stringify(stops)} title={dayTitle} stops={stops} />
}
