"use client"

import { useRouter } from "next/navigation"
import { DataTable } from "@/components/ui/data-table"
import { bookingColumns } from "@/components/app/booking/booking-table/booking-table-column"
import { ListBookingDTO } from "@/actions/bookings/listBookings"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import PaginationMeta from "@/types/pagination-meta"

interface BookingsTableProps {
  bookings: ListBookingDTO[]
  paginationMeta: PaginationMeta
  toolbar?: React.ReactNode
}

export function BookingsTable({
  bookings,
  paginationMeta,
  toolbar,
}: BookingsTableProps) {
  const router = useRouter()
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={bookings}
      toolbar={toolbar}
      columns={bookingColumns}
      onRowClick={(booking) => router.push(`/booking/${booking.identifier}`)}
      initialColumnVisibility={{
        "Trip Progress": false,
        "Ride Type": false,
        Departure: false,
        Destination: false,
        "Assigned Driver": false,
        Recurring: false,
        "Date of Ride": false,
      }}
      paginationMeta={paginationMeta}
      {...pageNavigation}
    />
  )
}
