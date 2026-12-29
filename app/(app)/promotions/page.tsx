export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { PromotionsView } from "@/components/app/promotions/promotions-view"
import listPromotions from "@/actions/promotions/listPromotions"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; limit?: string }>
}) {
  const params = await searchParams
  const page = Math.max(1, Number(params.page) || 1)
  const limit = [10, 20, 30, 40, 50].includes(Number(params.limit))
    ? Number(params.limit)
    : 20
  const { promotions, paginationMeta } = await listPromotions({ page, limit })
  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Promotions", href: "/promotions" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PromotionsView
          promotions={promotions}
          paginationMeta={paginationMeta}
        />
      </PageShell>
    </AppLayout>
  )
}
