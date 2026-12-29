export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import { listAvailableVehicles } from "@/actions/mvest/agreements"
import { listOwners } from "@/actions/mvest/owners"
import { AgreementsView } from "@/components/app/mvest/agreements-view"
import AppLayout from "@/components/layouts/app-layout"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const [{ owners }, vehicles] = await Promise.all([
    listOwners({ page: 1, limit: 50, status: "active" }),
    listAvailableVehicles({ page: 1, limit: 20 }),
  ])
  const breadcrumbs: BreadcrumbItem[] = [
    { title: "MVest", href: "#" },
    { title: "Agreements", href: "/mvest/agreements" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <AgreementsView initialOwners={owners} initialVehicles={vehicles} />
      </PageShell>
    </AppLayout>
  )
}
