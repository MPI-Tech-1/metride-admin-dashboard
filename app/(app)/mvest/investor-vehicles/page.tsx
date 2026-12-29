export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { InvestorVehiclesSection } from "@/components/app/mvest/investor-vehicles-section"
import listInvestorVehicles from "@/actions/mvest/listInvestorVehicles"
import listInvestors from "@/actions/mvest/listInvestors"
import listRideTypes from "@/actions/settings/listRideTypes"
import listVehicleMakes from "@/actions/settings/listVehicleMakes"
import listVehicleModels from "@/actions/settings/listVehicleModels"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const [{ investorVehicles }, { investors }, rideTypes, makes, models] =
    await Promise.all([
      listInvestorVehicles(),
      listInvestors(),
      listRideTypes(),
      listVehicleMakes(),
      listVehicleModels(),
    ])

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "MVest", href: "#" },
    { title: "Investor Vehicles", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <InvestorVehiclesSection
          investorVehicles={investorVehicles}
          investors={investors}
          rideTypes={rideTypes}
          makes={makes}
          models={models}
        />
      </PageShell>
    </AppLayout>
  )
}
