"use server"

import { unstable_rethrow } from "next/navigation"

import httpClientInstance from "@/actions/http-client"
import type { CityDTO } from "@/actions/settings/listCities"
import type { TrackingCity } from "@/components/app/tracking/live-tracking-map"

/**
 * Cities for the map's selector. Uses the public list, because the settings one is
 * closed to Operations. The map works without it, so a failure gives an empty list.
 */
export default async function listTrackingCities(): Promise<TrackingCity[]> {
  try {
    const { data } = await httpClientInstance.get<{ results: CityDTO[] }>(
      "/common/location/cities"
    )
    return data.results
      .map(({ name, latitude, longitude }) => ({
        name,
        lat: Number(latitude),
        lng: Number(longitude),
      }))
      .filter(({ lat, lng }) => Number.isFinite(lat) && Number.isFinite(lng))
  } catch (error) {
    unstable_rethrow(error)
    console.error("listTrackingCities failed", error)
    return []
  }
}
