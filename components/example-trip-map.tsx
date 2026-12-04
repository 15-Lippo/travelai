'use client'

import dynamic from 'next/dynamic'
import type { ExamplePlace } from '@/lib/example-trips'

const ExampleTripLeaflet = dynamic(() => import('@/components/example-trip-leaflet'), {
  ssr: false,
  loading: () => <div className="h-72 w-full rounded-lg border border-border bg-muted" aria-hidden="true" />,
})

export function ExampleTripMap({ places, title }: { places: ExamplePlace[]; title: string }) {
  return <ExampleTripLeaflet places={places} title={title} />
}
