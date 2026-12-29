"use server"

import axios from "axios"

import httpClientInstance from "@/actions/http-client"
import type { DeliveryDetailDTO } from "@/lib/deliveries"

/** Returns null when there is no such delivery. */
export default async function getDelivery(
  identifier: string
): Promise<DeliveryDetailDTO | null> {
  try {
    const { data } = await httpClientInstance.get<{
      results: DeliveryDetailDTO
    }>(`/admins/deliveries/${encodeURIComponent(identifier)}`)
    return data.results
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) return null
    throw error
  }
}
