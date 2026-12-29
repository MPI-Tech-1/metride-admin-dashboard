export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import listVehicleMakes from "@/actions/settings/listVehicleMakes"
import { VehicleMakesSection } from "@/components/app/settings/vehicle-makes-section"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const makes = await listVehicleMakes()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Vehicle makes", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <VehicleMakesSection makes={makes} />
      </PageShell>
    </AppLayout>
  )
}
