"use client"

import { AdvancedMarker, APIProvider, Map } from "@vis.gl/react-google-maps"

import { MapsConfigNotice } from "@/components/app/common/maps-config-notice"
import {
  isGoogleMapsClientReady,
  type GoogleMapsClientConfig,
} from "@/lib/google-maps-client"

interface Coordinates {
  latitude: number
  longitude: number
}

interface DeliveryMapProps {
  googleMaps: GoogleMapsClientConfig
  pickup: Coordinates
  dropoff: Coordinates
  driver: Coordinates | null
}

export function DeliveryMap({
  googleMaps,
  pickup,
  dropoff,
  driver,
}: DeliveryMapProps) {
  if (!isGoogleMapsClientReady(googleMaps)) return <MapsConfigNotice />

  const markers = [
    { title: "Pickup", position: pickup, color: "bg-success" },
    { title: "Drop-off", position: dropoff, color: "bg-destructive" },
    ...(driver
      ? [{ title: "Driver", position: driver, color: "bg-info" }]
      : []),
  ]
  const latitudes = markers.map((marker) => marker.position.latitude)
  const longitudes = markers.map((marker) => marker.position.longitude)

  return (
    <>
      <div className="h-80 overflow-hidden rounded-lg">
        <APIProvider apiKey={googleMaps.apiKey}>
          <Map
            mapId={googleMaps.mapId}
            gestureHandling="cooperative"
            defaultBounds={{
              north: Math.max(...latitudes),
              south: Math.min(...latitudes),
              east: Math.max(...longitudes),
              west: Math.min(...longitudes),
              padding: 64,
            }}
          >
            {markers.map(({ title, position, color }) => (
              <AdvancedMarker
                key={title}
                title={title}
                position={{ lat: position.latitude, lng: position.longitude }}
              >
                <div
                  className={`size-5 rounded-full border-2 border-white shadow-lg ${color}`}
                />
              </AdvancedMarker>
            ))}
          </Map>
        </APIProvider>
      </div>
      <ul className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
        {markers.map(({ title, color }) => (
          <li key={title} className="flex items-center gap-1.5">
            <span aria-hidden className={`size-3 rounded-full ${color}`} />
            {title}
          </li>
        ))}
      </ul>
    </>
  )
}
