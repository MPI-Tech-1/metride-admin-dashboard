export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { FilterSelect } from "@/components/app/common/filter-select"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { BookingSectionCards } from "@/components/app/booking/section-cards"
import { BookingsTable } from "@/components/app/booking/booking-table"
import listBookings from "@/actions/bookings/listBookings"
import getBookingMetrics from "@/actions/dashboard/getBookingMetrics"
import {
  BOOKING_FILTERS,
  bookingFilterOptions,
  NEEDS_DRIVER,
} from "@/lib/bookings"
import { oneOf } from "@/lib/one-of"
import {
  parsePagination,
  type PaginationSearchParams,
} from "@/lib/parse-pagination"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<PaginationSearchParams & { status?: string }>
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Bookings",
      href: "#",
    },
  ]

  const params = await searchParams
  const filter = oneOf(params.status, BOOKING_FILTERS)

  const [{ bookings, paginationMeta }, metrics] = await Promise.all([
    listBookings({
      ...parsePagination(params),
      ...(filter === NEEDS_DRIVER ? { needsDriver: true } : { status: filter }),
    }),
    getBookingMetrics(),
  ])

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Bookings"
          description="View and manage all customer ride bookings."
        />
        <BookingSectionCards metrics={metrics} />
        <Suspense>
          <BookingsTable
            toolbar={
              <Suspense>
                <FilterSelect
                  name="status"
                  label="Status"
                  options={bookingFilterOptions}
                />
              </Suspense>
            }
            bookings={bookings}
            paginationMeta={paginationMeta}
          />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
