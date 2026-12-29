"use client"

import { MapsConfigNotice } from "@/components/app/common/maps-config-notice"
import { useEffect, useRef, useState } from "react"
import {
  ControlPosition,
  APIProvider,
  Map,
  AdvancedMarker,
  useMap,
} from "@vis.gl/react-google-maps"
import { io, Socket } from "socket.io-client"
import { useSession } from "next-auth/react"
import { IconCar, IconWifi, IconWifiOff } from "@tabler/icons-react"

import type { GoogleMapsClientConfig } from "@/lib/google-maps-client"
import { isGoogleMapsClientReady } from "@/lib/google-maps-client"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export interface TrackingCity {
  name: string
  lat: number
  lng: number
}

/** Middle of Nigeria, for when no city could be loaded. */
const COUNTRY_CENTER = { lat: 9.0765, lng: 8.6775 }
const COUNTRY_ZOOM = 6
const CITY_ZOOM = 13

interface BookingDriver {
  bookingIdentifier: string
  driverFullName: string
  customerFullName: string
  lat: number
  lng: number
  path: { lat: number; lng: number }[]
}

type BookingDriverMap = Record<string, BookingDriver>

function parseCoords(str: string): { lat: number; lng: number } | null {
  const [latStr, lngStr] = str.split(",")
  const lat = Number(latStr)
  const lng = Number(lngStr)
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null
  return { lat, lng }
}

function MapController({ center }: { center: { lat: number; lng: number } }) {
  const map = useMap()

  useEffect(() => {
    if (!map) return
    map.panTo(center)
  }, [map, center])

  return null
}

function DriverPolylines({
  drivers,
}: {
  drivers: Array<{ id: string; path: { lat: number; lng: number }[] }>
}) {
  const map = useMap()

  useEffect(() => {
    if (!map || drivers.length === 0) return

    const palette = ["#2563EB", "#DC2626", "#16A34A", "#7C3AED", "#EA580C"]
    const overlays: google.maps.Polyline[] = []

    drivers.forEach((driver, index) => {
      if (driver.path.length < 2) return

      const color = palette[index % palette.length]

      const outerPolyline = new window.google.maps.Polyline({
        path: driver.path,
        strokeColor: "#FFFFFF",
        strokeOpacity: 0.95,
        strokeWeight: 8,
        geodesic: true,
      })

      const innerPolyline = new window.google.maps.Polyline({
        path: driver.path,
        strokeColor: color,
        strokeOpacity: 0.95,
        strokeWeight: 4,
        geodesic: true,
      })

      outerPolyline.setMap(map)
      innerPolyline.setMap(map)
      overlays.push(outerPolyline, innerPolyline)
    })

    return () => {
      overlays.forEach((overlay) => overlay.setMap(null))
    }
  }, [map, drivers])

  return null
}

export function LiveTrackingMap({
  cities,
  googleMaps,
  websocketUrl,
}: {
  cities: TrackingCity[]
  googleMaps: GoogleMapsClientConfig
  websocketUrl: string
}) {
  const { data: session } = useSession()
  const [connected, setConnected] = useState(false)
  const [bookingDrivers, setBookingDrivers] = useState<BookingDriverMap>({})
  const [selectedCity, setSelectedCity] = useState<TrackingCity | undefined>(
    cities[0]
  )
  const socketRef = useRef<Socket | null>(null)

  const accessToken = session?.user?.accessToken

  useEffect(() => {
    if (!accessToken) return

    const socket = io(websocketUrl, {
      auth: { token: accessToken },
      transports: ["websocket"],
    })
    socketRef.current = socket

    socket.on("connect", () => {
      setConnected(true)
      socket.emit("join", "room:admins")
    })

    socket.on("disconnect", () => {
      setConnected(false)
    })

    socket.on("booking:driver-location", (data) => {
      const coords = parseCoords(data.gpsCoordinates)
      if (!coords) return

      const driverName =
        data.driver.fullName ??
        `${data.driver.firstName ?? ""} ${data.driver.lastName ?? ""}`.trim()
      const customerName =
        data.customer.fullName ??
        `${data.customer.firstName ?? ""} ${data.customer.lastName ?? ""}`.trim()

      setBookingDrivers((prev) => {
        const previousDriver = prev[data.driver.identifier]
        const previousPath = previousDriver?.path ?? []
        const lastPoint = previousPath[previousPath.length - 1]
        const isSamePoint =
          lastPoint?.lat === coords.lat && lastPoint?.lng === coords.lng

        const nextPath = isSamePoint
          ? previousPath
          : [...previousPath, coords].slice(-60)

        return {
          ...prev,
          [data.driver.identifier]: {
            bookingIdentifier: data.identifier,
            driverFullName: driverName,
            customerFullName: customerName,
            ...coords,
            path: nextPath,
          },
        }
      })
    })

    return () => {
      socket.disconnect()
    }
  }, [websocketUrl, accessToken])

  const driverEntries = Object.entries(bookingDrivers)
  const showMapsConfigHint = !isGoogleMapsClientReady(googleMaps)

  return (
    <div className="relative h-full w-full">
      <APIProvider apiKey={googleMaps.apiKey}>
        <Map
          style={{ width: "100%", height: "100%" }}
          defaultCenter={selectedCity ?? COUNTRY_CENTER}
          defaultZoom={selectedCity ? CITY_ZOOM : COUNTRY_ZOOM}
          gestureHandling="greedy"
          // Google's own buttons default to the corners our controls use.
          mapTypeControlOptions={{ position: ControlPosition.LEFT_BOTTOM }}
          fullscreenControlOptions={{ position: ControlPosition.RIGHT_BOTTOM }}
          mapId={googleMaps.mapId}
        >
          {selectedCity ? <MapController center={selectedCity} /> : null}
          <DriverPolylines
            drivers={driverEntries.map(([id, driver]) => ({
              id,
              path: driver.path,
            }))}
          />

          {driverEntries.map(([driverId, driver]) => (
            <AdvancedMarker
              key={driverId}
              position={{ lat: driver.lat, lng: driver.lng }}
              title={driver.driverFullName}
            >
              <div className="group relative flex flex-col items-center">
                {/* Tooltip */}
                <div className="pointer-events-none absolute -top-16 rounded-lg bg-foreground px-3 py-2 text-xs font-medium whitespace-nowrap text-background opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100">
                  <p className="font-semibold">{driver.driverFullName}</p>
                  <p className="text-xs text-background/70">
                    {driver.customerFullName}
                  </p>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-foreground" />
                </div>
                {/* Marker */}
                <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-primary text-primary-foreground shadow-xl">
                  <IconCar size={24} />
                  <span className="absolute -right-1 -bottom-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-success" />
                </div>
                <div className="mt-0.5 h-2 w-0.5 bg-foreground/40" />
              </div>
            </AdvancedMarker>
          ))}
        </Map>
      </APIProvider>

      {showMapsConfigHint && (
        <MapsConfigNotice className="absolute bottom-4 left-1/2 z-20 w-[min(100%-1.5rem,28rem)] -translate-x-1/2 shadow-lg" />
      )}

      {/* Connection status — top left */}
      <div className="absolute top-3 left-3 flex flex-col gap-2">
        <div
          className={`flex items-center gap-1.5 rounded-full border bg-card px-3 py-1.5 text-xs font-medium shadow-sm ${
            connected ? "text-success" : "text-destructive"
          }`}
        >
          {connected ? <IconWifi size={13} /> : <IconWifiOff size={13} />}
          {connected ? "Live" : "Disconnected"}
        </div>

        {driverEntries.length > 0 && (
          <div className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium shadow-sm">
            {driverEntries.length} driver
            {driverEntries.length !== 1 ? "s" : ""} on a trip
          </div>
        )}
      </div>

      {/* City selector — top right */}
      {selectedCity ? (
        <div className="absolute top-3 right-3">
          <Select
            value={selectedCity.name}
            onValueChange={(name) => {
              const city = cities.find((c) => c.name === name)
              if (city) setSelectedCity(city)
            }}
          >
            <SelectTrigger
              aria-label="City"
              className="w-44 bg-card shadow-sm dark:bg-card"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city.name} value={city.name}>
                  {city.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : null}

      {/* Empty state */}
      {connected && driverEntries.length === 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded-xl border bg-card px-6 py-4 text-center shadow-lg">
            <IconCar size={32} className="mx-auto mb-2 text-muted-foreground" />
            <p className="text-sm font-medium">No drivers on a trip</p>
            <p className="text-xs text-muted-foreground">
              Waiting for live booking pushes…
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
