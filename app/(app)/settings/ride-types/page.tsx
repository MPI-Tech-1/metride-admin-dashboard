export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { RideTypesSection } from "@/components/app/settings/ride-types-section"
import listRideTypes from "@/actions/settings/listRideTypes"
import { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const rideTypes = await listRideTypes()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Ride types", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <RideTypesSection rideTypes={rideTypes} />
      </PageShell>
    </AppLayout>
  )
}
