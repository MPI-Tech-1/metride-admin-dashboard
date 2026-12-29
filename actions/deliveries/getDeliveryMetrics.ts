"use server"

import httpClientInstance from "@/actions/http-client"

export interface DeliveryMetrics {
  total: number
  awaitingPayment: number
  awaitingDriver: number
  inProgress: number
  delivered: number
  cancelled: number
  failed: number
}

export default async function getDeliveryMetrics(): Promise<DeliveryMetrics> {
  const { data } = await httpClientInstance.get<{ results: DeliveryMetrics }>(
    "/admins/deliveries/metrics"
  )
  return data.results
}
