export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { CustomerSectionCards } from "@/components/app/customer/section-cards"
import { CustomersTable } from "@/components/app/customer/customer-table"
import listCustomers from "@/actions/customers/listCustomers"
import getCustomerMetrics from "@/actions/dashboard/getCustomerMetrics"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>
}) {
  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Customers",
      href: "#",
    },
  ]

  const { page: pageParam, limit: limitParam } = await searchParams
  const page = Number(pageParam) || 1
  const limit = Number(limitParam) || 50

  const [{ customers, paginationMeta }, metrics] = await Promise.all([
    listCustomers({ page, limit }),
    getCustomerMetrics(),
  ])

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Customers"
          description="View and manage all registered customer accounts."
        />
        <CustomerSectionCards metrics={metrics} />
        <Suspense>
          <CustomersTable
            customers={customers}
            paginationMeta={paginationMeta}
          />
        </Suspense>
      </PageShell>
    </AppLayout>
  )
}
