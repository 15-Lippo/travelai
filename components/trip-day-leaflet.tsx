'use client'

import 'leaflet/dist/leaflet.css'
import { CircleMarker, MapContainer, Polyline, TileLayer, Tooltip } from 'react-leaflet'

type Stop = { name: string; lat: number; lng: number }

export default function TripDayLeaflet({ title, stops }: { title: string; stops: Stop[] }) {
  const positions = stops.map((stop) => [stop.lat, stop.lng] as [number, number])

  return (
    <div role="region" aria-label={`Mappa: ${title}`} className="overflow-hidden rounded-lg border border-border">
      <MapContainer
        bounds={positions}
        boundsOptions={{ padding: [24, 24], maxZoom: 14 }}
        scrollWheelZoom={false}
        className="h-64 w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Polyline positions={positions} pathOptions={{ color: '#5c3d12', dashArray: '6 6' }} />
        {stops.map((stop, index) => (
          <CircleMarker
            key={`${stop.name}-${index}`}
            center={[stop.lat, stop.lng]}
            radius={8}
            pathOptions={{ color: '#5c3d12', fillColor: '#c08a3e', fillOpacity: 0.95 }}
          >
            <Tooltip>{`${index + 1}. ${stop.name}`}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
      <ol className="sr-only">
        {stops.map((stop, index) => (
          <li key={`${stop.name}-${index}`}>{stop.name}</li>
        ))}
      </ol>
    </div>
  )
}
