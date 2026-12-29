export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { DriversTable } from "@/components/app/driver/driver-table"
import listDrivers from "@/actions/drivers/listDrivers"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Drivers",
      href: "#",
    },
  ]

  const { page: pageParam, limit: limitParam } = await searchParams
  const page = Number(pageParam) || 1
  const limit = Number(limitParam) || 50

  const { drivers, paginationMeta } = await listDrivers({ page, limit })

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Drivers"
          description="Manage and view driver information and performance."
        />
        <Suspense>
          <DriversTable drivers={drivers} paginationMeta={paginationMeta} />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
