"use server"

import httpClientInstance from "@/actions/http-client"
import { apiErrorMessage } from "@/lib/api-error"

export interface AvailableDriver {
  identifier: string
  firstName: string
  lastName: string
  mobileNumber: string | null
  distanceToPickupInMeters: number | null
}

export type ListAvailableDriversResult =
  | { success: true; drivers: AvailableDriver[] }
  | { success: false; message: string }

/** Drivers free to take the delivery now, nearest first. */
export default async function listAvailableDrivers(
  deliveryIdentifier: string
): Promise<ListAvailableDriversResult> {
  try {
    const { data } = await httpClientInstance.get<{
      results: { drivers: AvailableDriver[] }
    }>(`/admins/deliveries/${deliveryIdentifier}/available-drivers`)
    return { success: true, drivers: data.results.drivers }
  } catch (error) {
    return {
      success: false,
      message: apiErrorMessage(error, "Could not load drivers."),
    }
  }
}
