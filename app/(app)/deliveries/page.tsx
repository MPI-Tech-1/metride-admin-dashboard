export const dynamic = "force-dynamic"

import { Suspense } from "react"

import getDeliveryMetrics from "@/actions/deliveries/getDeliveryMetrics"
import listDeliveries from "@/actions/deliveries/listDeliveries"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import { DeliveriesTable } from "@/components/app/delivery/deliveries-table"
import { DeliveryFilters } from "@/components/app/delivery/delivery-filters"
import { DeliverySectionCards } from "@/components/app/delivery/delivery-section-cards"
import AppLayout from "@/components/layouts/app-layout"
import {
  DELIVERY_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  VEHICLE_TYPES,
} from "@/lib/deliveries"
import { oneOf } from "@/lib/one-of"
import { parsePagination } from "@/lib/parse-pagination"

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function parseDate(value: string | undefined) {
  if (!value || !DATE_PATTERN.test(value)) return undefined
  const date = new Date(`${value}T00:00:00Z`)
  // Rejects days that do not exist, such as 31 February.
  const isReal =
    !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
  return isReal ? value : undefined
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const params = await searchParams

  const [{ deliveries, paginationMeta }, metrics] = await Promise.all([
    listDeliveries({
      ...parsePagination(params),
      searchQuery: params.search?.slice(0, 100) || undefined,
      status: oneOf(params.status, DELIVERY_STATUSES),
      vehicleType: oneOf(params.vehicleType, VEHICLE_TYPES),
      paymentMethod: oneOf(params.paymentMethod, PAYMENT_METHODS),
      paymentStatus: oneOf(params.paymentStatus, PAYMENT_STATUSES),
      from: parseDate(params.from),
      to: parseDate(params.to),
    }),
    getDeliveryMetrics(),
  ])

  return (
    <AppLayout breadcrumbs={[{ title: "Deliveries", href: "#" }]}>
      <PageShell>
        <PageHeader
          title="Deliveries"
          description="Follow packages, assign drivers and step in when something goes wrong."
        />
        <DeliverySectionCards metrics={metrics} />
        <Suspense>
          <DeliveriesTable
            toolbar={<DeliveryFilters />}
            deliveries={deliveries}
            paginationMeta={paginationMeta}
          />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
