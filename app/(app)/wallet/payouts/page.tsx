export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { FilterSelect } from "@/components/app/common/filter-select"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import {
  parsePagination,
  type PaginationSearchParams,
} from "@/lib/parse-pagination"
import { APPROVAL_STATUSES, approvalStatusOptions } from "@/lib/approvals"
import { oneOf } from "@/lib/one-of"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { PayoutsTable } from "@/components/app/wallet/payouts-table"
import { PayoutSectionCards } from "@/components/app/wallet/payout-section-cards"
import listDriverWithdrawalRequests from "@/actions/wallet/listDriverWithdrawalRequests"
import getPayoutMetrics from "@/actions/dashboard/getPayoutMetrics"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<PaginationSearchParams & { status?: string }>
}) {
  const params = await searchParams
  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Wallet Transactions", href: "#" },
    { title: "Payouts", href: "#" },
  ]

  const [{ withdrawalRequests, paginationMeta }, metrics] = await Promise.all([
    listDriverWithdrawalRequests({
      ...parsePagination(params),
      status: oneOf(params.status, APPROVAL_STATUSES),
    }),
    getPayoutMetrics(),
  ])

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Driver payout requests"
          description="Review and process driver withdrawal requests."
        />
        <PayoutSectionCards metrics={metrics} />
        <PayoutsTable
          toolbar={
            <Suspense>
              <FilterSelect
                name="status"
                label="Status"
                options={approvalStatusOptions}
              />
            </Suspense>
          }
          withdrawalRequests={withdrawalRequests}
          paginationMeta={paginationMeta}
        />
      </PageShell>
    </AppLayout>
  )
}
