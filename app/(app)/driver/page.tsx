export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { FilterSelect } from "@/components/app/common/filter-select"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { DriversTable } from "@/components/app/driver/driver-table"
import listDrivers from "@/actions/drivers/listDrivers"
import { APPROVAL_STATUSES, approvalStatusOptions } from "@/lib/approvals"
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
      title: "Drivers",
      href: "#",
    },
  ]

  const params = await searchParams
  const { drivers, paginationMeta } = await listDrivers({
    ...parsePagination(params),
    status: oneOf(params.status, APPROVAL_STATUSES),
  })

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Drivers"
          description="Manage and view driver information and performance."
        />
        <Suspense>
          <DriversTable
            toolbar={
              <Suspense>
                <FilterSelect
                  name="status"
                  label="Status"
                  options={approvalStatusOptions}
                />
              </Suspense>
            }
            drivers={drivers}
            paginationMeta={paginationMeta}
          />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
