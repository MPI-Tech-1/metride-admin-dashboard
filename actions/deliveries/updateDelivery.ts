"use server"

import { revalidatePath } from "next/cache"

import httpClientInstance from "@/actions/http-client"
import { apiErrorMessage } from "@/lib/api-error"

export type DeliveryChange =
  | { action: "assign-driver"; driverIdentifier: string }
  | { action: "accept" }
  | {
      action: "progress"
      status: "at-pickup" | "picked-up" | "in-transit"
      cashReceived?: boolean
    }
  | { action: "complete"; reason: string }
  | { action: "fail"; reason: string; refundCustomer: boolean }
  | { action: "cancel"; reason: string }
  | { action: "mark-refunded" }

export interface UpdateDeliveryResult {
  success: boolean
  message: string
}

export default async function updateDelivery(
  deliveryIdentifier: string,
  change: DeliveryChange
): Promise<UpdateDeliveryResult> {
  const { action, ...body } = change
  const isPatch = action === "assign-driver" || action === "progress"
  try {
    const { data } = await httpClientInstance.request<{ message: string }>({
      method: isPatch ? "patch" : "post",
      url: `/admins/deliveries/${deliveryIdentifier}/${action}`,
      data: body,
    })
    revalidatePath("/deliveries")
    return { success: true, message: data.message }
  } catch (error) {
    return {
      success: false,
      message: apiErrorMessage(error, "Could not update the delivery."),
    }
  }
}
