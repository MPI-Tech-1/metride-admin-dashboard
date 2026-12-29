export const dynamic = "force-dynamic"

import listActiveDrivers from "@/actions/drivers/listActiveDrivers"
import { ActiveDriversView } from "@/components/app/drivers/active-drivers-view"
import AppLayout from "@/components/layouts/app-layout"
import { getGoogleMapsClientConfig } from "@/lib/google-maps-client-config"
import { BreadcrumbItem } from "@/types/breadcrumb"

const breadcrumbs: BreadcrumbItem[] = [
  { title: "Drivers", href: "/driver" },
  { title: "Active drivers", href: "#" },
]

export default async function Page() {
  const googleMaps = getGoogleMapsClientConfig()
  const initialActiveDrivers = await listActiveDrivers().catch(() => ({
    drivers: [],
    paginationMeta: null,
  }))

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <h1 className="sr-only">Active drivers</h1>
      <div className="-mx-4 -mt-2 -mb-4 flex h-[calc(100svh-3.5rem)] overflow-hidden lg:-mx-6">
        <ActiveDriversView
          googleMaps={googleMaps}
          initialDrivers={initialActiveDrivers.drivers}
        />
      </div>
    </AppLayout>
  )
}
