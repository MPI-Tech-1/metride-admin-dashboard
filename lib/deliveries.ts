/** Delivery values shared by the pages, filters and actions. Amounts are in kobo. */

export const DELIVERY_STATUSES = [
  "awaiting-payment",
  "searching",
  "assigned",
  "accepted",
  "at-pickup",
  "picked-up",
  "in-transit",
  "delivered",
  "cancelled",
  "failed",
] as const
export type DeliveryStatus = (typeof DELIVERY_STATUSES)[number]

export const VEHICLE_TYPES = ["bike", "car", "van"] as const
export type VehicleType = (typeof VEHICLE_TYPES)[number]

export const PAYMENT_METHODS = ["card", "cash"] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]

export const PAYMENT_STATUSES = [
  "pending",
  "completed",
  "failed",
  "cancelled",
  "refund-due",
  "refunded",
] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]

/** Labels for statuses that need more than their own name. */
export const DELIVERY_STATUS_LABELS: Partial<Record<DeliveryStatus, string>> = {
  searching: "Needs a driver",
  assigned: "Waiting for driver",
}

export interface DeliveryPlace {
  address: string
  latitude: number
  longitude: number
}

export interface DeliveryDTO {
  identifier: string
  status: DeliveryStatus
  vehicleType: VehicleType
  pickup: DeliveryPlace
  dropoff: DeliveryPlace
  package: {
    size: "small" | "medium" | "large"
    category: string
    isFragile: boolean
    note: string | null
  }
  distanceInMeters: number
  durationInSeconds: number
  price: {
    baseAmount: number
    distanceAmount: number
    sizeAmount: number
    fragileAmount: number
    totalAmount: number
  }
  createdAt: string
  deliveredAt: string | null
  cancelledAt: string | null
  recipient: { name: string; phone: string }
  payment: {
    method: PaymentMethod
    status: PaymentStatus
    amountDue: number
    amountPaid: number
    paidAt: string | null
    refundedAt: string | null
  }
  customer: {
    identifier: string
    firstName: string
    lastName: string
    email: string
    mobileNumber: string | null
  } | null
  driver: {
    identifier: string
    firstName: string
    lastName: string
    mobileNumber: string | null
    vehicle: {
      make: string | null
      model: string | null
      color: string | null
      plateNumber: string | null
    } | null
  } | null
  driverSharePercentage: number | null
  closingReason: string | null
  isCodeLocked: boolean
}

export interface DeliveryEvent {
  type: string
  reason: string | null
  actorType: "customer" | "driver" | "admin" | "system"
  actorName: string | null
  createdAt: string
}

export interface DeliveryDetailDTO extends DeliveryDTO {
  driverLocation: {
    latitude: number
    longitude: number
    recordedAt: string
  } | null
  events: DeliveryEvent[]
}

export interface DeliveryRate {
  basePrice: number
  pricePerKilometer: number
  mediumSurcharge: number
  largeSurcharge: number
  fragileSurcharge: number
  isActive: boolean
  updatedAt: string
}

export interface VehicleDeliveryRate {
  vehicleType: VehicleType
  rate: DeliveryRate | null
}
