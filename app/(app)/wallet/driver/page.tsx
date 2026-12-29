export const dynamic = "force-dynamic"

import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import {
  parsePagination,
  type PaginationSearchParams,
} from "@/lib/parse-pagination"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { DriverTransactionsTable } from "@/components/app/wallet/driver-transactions-table"
import { WalletMetricCards } from "@/components/app/wallet/wallet-metric-cards"
import listDriverTransactions from "@/actions/wallet/listDriverTransactions"
import getWalletTransactionMetrics from "@/actions/dashboard/getWalletTransactionMetrics"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<PaginationSearchParams>
}) {
  const pagination = parsePagination(await searchParams)
  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Wallet Transactions", href: "#" },
    { title: "Driver", href: "#" },
  ]

  const [{ transactions, paginationMeta }, metrics] = await Promise.all([
    listDriverTransactions(pagination),
    getWalletTransactionMetrics(),
  ])

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Driver wallet transactions"
          description="View all wallet transactions made by drivers on the platform."
        />
        <WalletMetricCards metrics={metrics} />
        <DriverTransactionsTable
          transactions={transactions}
          paginationMeta={paginationMeta}
        />
      </PageShell>
    </AppLayout>
  )
}
