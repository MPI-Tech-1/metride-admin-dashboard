export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { BookingSectionCards } from "@/components/app/booking/section-cards"
import { BookingsTable } from "@/components/app/booking/booking-table"
import listBookings from "@/actions/bookings/listBookings"
import getBookingMetrics from "@/actions/dashboard/getBookingMetrics"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Bookings",
      href: "#",
    },
  ]

  const { page: pageParam, limit: limitParam } = await searchParams
  const page = Number(pageParam) || 1
  const limit = Number(limitParam) || 50

  const [{ bookings, paginationMeta }, metrics] = await Promise.all([
    listBookings({ page, limit }),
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
          <BookingsTable bookings={bookings} paginationMeta={paginationMeta} />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
