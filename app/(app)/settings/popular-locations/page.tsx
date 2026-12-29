export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { PopularLocationsSection } from "@/components/app/settings/popular-locations-section"
import listCities from "@/actions/settings/listCities"
import listPopularLocations from "@/actions/settings/listPopularLocations"
import { getGoogleMapsClientConfig } from "@/lib/google-maps-client-config"
import { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const [locations, cities] = await Promise.all([
    listPopularLocations(),
    listCities(),
  ])
  const googleMaps = getGoogleMapsClientConfig()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Popular routes", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PopularLocationsSection
          locations={locations}
          cities={cities}
          googleMaps={googleMaps}
        />
      </PageShell>
    </AppLayout>
  )
}
