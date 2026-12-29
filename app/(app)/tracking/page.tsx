export const dynamic = "force-dynamic"

import listTrackingCities from "@/actions/tracking/listTrackingCities"
import AppLayout from "@/components/layouts/app-layout"
import { LiveTrackingMap } from "@/components/app/tracking/live-tracking-map"
import { getGoogleMapsClientConfig } from "@/lib/google-maps-client-config"
import { BreadcrumbItem } from "@/types/breadcrumb"

const breadcrumbs: BreadcrumbItem[] = [{ title: "Live Tracking", href: "#" }]

export default async function Page() {
  const cities = await listTrackingCities()
  const googleMaps = getGoogleMapsClientConfig()
  // const websocketUrl = process.env.WEBSOCKET_BASE_URL ?? "https://api.metride.app"
  const websocketUrl = "https://api.metride.app"

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <h1 className="sr-only">Live tracking</h1>
      <div className="-mx-4 -mt-2 -mb-4 flex h-[calc(100svh-3.5rem)] overflow-hidden lg:-mx-6">
        <LiveTrackingMap
          cities={cities}
          googleMaps={googleMaps}
          websocketUrl={websocketUrl}
        />
      </div>
    </AppLayout>
  )
}
