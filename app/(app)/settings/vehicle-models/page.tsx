export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import listVehicleMakes from "@/actions/settings/listVehicleMakes"
import listVehicleModels from "@/actions/settings/listVehicleModels"
import { VehicleModelsSection } from "@/components/app/settings/vehicle-models-section"
import AppLayout from "@/components/layouts/app-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const [makes, models] = await Promise.all([
    listVehicleMakes(),
    listVehicleModels(),
  ])

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Vehicle models", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <VehicleModelsSection makes={makes} models={models} />
      </PageShell>
    </AppLayout>
  )
}
