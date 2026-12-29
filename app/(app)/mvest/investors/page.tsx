export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { InvestorsSection } from "@/components/app/mvest/investors-section"
import listInvestors from "@/actions/mvest/listInvestors"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const { investors } = await listInvestors()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "MVest", href: "#" },
    { title: "Investors", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <InvestorsSection investors={investors} />
      </PageShell>
    </AppLayout>
  )
}
