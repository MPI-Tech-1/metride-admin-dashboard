"use server"

import httpClientInstance from "@/actions/http-client"
import PaginationMeta from "@/types/pagination-meta"

interface BookingPerson {
  identifier: string
  firstName: string
  lastName: string
  email: string
}

interface BookingLocation {
  name: string
  gpsCoordinates: string
  type: string
}

interface RideType {
  identifier: string
  name: string
  numberOfSeats: number
  pricePerKilometer: number
  minimumPrice: number
}

interface BookingPayment {
  identifier: string
  paymentMethod: string
  basePrice: number
  paymentStatus: string
}

export interface ListBookingDTO {
  identifier: string
  typeOfBooking: "shuttle" | "instant"
  paymentTiming: "pay_now" | "pay_on_arrival"
  status: string
  tripProgress: string
  isRecurringBooking: boolean
  dateOfRide: string | null
  timeOfRide: string | null
  recurringBookingDates: {
    days?: string[]
    durationInWeeks?: number
  }
  rideType: RideType
  bookingPayment: BookingPayment
  departureLocation: BookingLocation
  customer: BookingPerson
  assignedDriver: BookingPerson | null
  destinationLocation: BookingLocation
  createdAt: string
}

interface ListBookingsResponse {
  status_code: number
  status: string
  message: string
  results: {
    bookings: ListBookingDTO[]
    paginationMeta: PaginationMeta
  }
}

export default async function listBookings({
  page = 1,
  limit = 10,
  customerIdentifier,
  assignedDriverIdentifier,
  status,
  needsDriver,
}: {
  page?: number
  limit?: number
  customerIdentifier?: string
  assignedDriverIdentifier?: string
  status?: string
  /** Only paid shuttles waiting for staff to give them a driver. */
  needsDriver?: boolean
} = {}): Promise<{
  bookings: ListBookingDTO[]
  paginationMeta: PaginationMeta
}> {
  const { data } = await httpClientInstance.get<ListBookingsResponse>(
    `/admins/bookings`,
    {
      params: {
        page,
        limit,
        ...(customerIdentifier ? { customerIdentifier } : {}),
        ...(assignedDriverIdentifier ? { assignedDriverIdentifier } : {}),
        status,
        needsDriver,
      },
    }
  )
  return {
    bookings: data.results.bookings,
    paginationMeta: data.results.paginationMeta,
  }
}
