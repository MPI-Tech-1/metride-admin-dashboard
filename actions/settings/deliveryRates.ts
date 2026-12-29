"use server"

import { revalidatePath } from "next/cache"

import httpClientInstance from "@/actions/http-client"
import { apiErrorMessage } from "@/lib/api-error"
import type {
  DeliveryRate,
  VehicleDeliveryRate,
  VehicleType,
} from "@/lib/deliveries"

export async function listDeliveryRates(): Promise<VehicleDeliveryRate[]> {
  const { data } = await httpClientInstance.get<{
    results: { rates: VehicleDeliveryRate[] }
  }>("/admins/settings/delivery-rates")
  return data.results.rates
}

export async function saveDeliveryRate(
  vehicleType: VehicleType,
  rate: Omit<DeliveryRate, "updatedAt">
): Promise<{ success: boolean; message: string }> {
  try {
    const { data } = await httpClientInstance.put<{ message: string }>(
      `/admins/settings/delivery-rates/${vehicleType}`,
      rate
    )
    revalidatePath("/settings/delivery-rates")
    return { success: true, message: data.message }
  } catch (error) {
    return {
      success: false,
      message: apiErrorMessage(error, "Could not save the rate."),
    }
  }
}
