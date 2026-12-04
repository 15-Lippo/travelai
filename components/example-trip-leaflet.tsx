'use client'

import 'leaflet/dist/leaflet.css'
import { CircleMarker, MapContainer, TileLayer, Tooltip } from 'react-leaflet'
import type { ExamplePlace } from '@/lib/example-trips'

export default function ExampleTripLeaflet({ places, title }: { places: ExamplePlace[]; title: string }) {
  const bounds = places.map((place) => [place.lat, place.lng] as [number, number])

  return (
    <div role="region" aria-label={`Mappa: ${title}`} className="overflow-hidden rounded-lg border border-border">
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="h-72 w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {places.map((place) => (
          <CircleMarker
            key={place.name}
            center={[place.lat, place.lng]}
            radius={7}
            pathOptions={{ color: '#5c3d12', fillColor: '#c08a3e', fillOpacity: 0.95 }}
          >
            <Tooltip>{place.name}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
      <p className="sr-only">Punti sulla mappa: {places.map((place) => place.name).join(', ')}</p>
    </div>
  )
}
