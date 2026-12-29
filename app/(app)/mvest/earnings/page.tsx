export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import { listEarnings } from "@/actions/mvest/earnings"
import { listOwners } from "@/actions/mvest/owners"
import { EarningsView } from "@/components/app/mvest/earnings-view"
import AppLayout from "@/components/layouts/app-layout"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string
    limit?: string
    ownerIdentifier?: string
  }>
}) {
  const params = await searchParams
  const page = Math.max(1, Number(params.page) || 1)
  const limit = [10, 20, 30, 40, 50].includes(Number(params.limit))
    ? Number(params.limit)
    : 20
  const [{ earnings, summary, paginationMeta }, { owners }] = await Promise.all(
    [
      listEarnings({
        page,
        limit,
        ownerIdentifier: params.ownerIdentifier,
      }),
      listOwners({ page: 1, limit: 50, status: "active" }),
    ]
  )
  const breadcrumbs: BreadcrumbItem[] = [
    { title: "MVest", href: "#" },
    { title: "Earnings", href: "/mvest/earnings" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <EarningsView
          earnings={earnings}
          summary={summary}
          owners={owners}
          paginationMeta={paginationMeta}
          ownerIdentifier={params.ownerIdentifier ?? ""}
        />
      </PageShell>
    </AppLayout>
  )
}
