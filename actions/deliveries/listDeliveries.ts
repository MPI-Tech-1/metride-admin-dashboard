"use server"

import httpClientInstance from "@/actions/http-client"
import type {
  DeliveryDTO,
  DeliveryStatus,
  PaymentMethod,
  PaymentStatus,
  VehicleType,
} from "@/lib/deliveries"
import type PaginationMeta from "@/types/pagination-meta"

export interface ListDeliveriesParams {
  page?: number
  limit?: number
  searchQuery?: string
  status?: DeliveryStatus
  vehicleType?: VehicleType
  paymentMethod?: PaymentMethod
  paymentStatus?: PaymentStatus
  from?: string
  to?: string
}

interface ListDeliveriesResponse {
  results: { deliveries: DeliveryDTO[]; paginationMeta: PaginationMeta }
}

export default async function listDeliveries(params: ListDeliveriesParams) {
  const { data } = await httpClientInstance.get<ListDeliveriesResponse>(
    "/admins/deliveries",
    { params }
  )
  return data.results
}
