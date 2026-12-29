export const dynamic = "force-dynamic"

import { PageShell } from "@/components/app/common/page-shell"
import AppLayout from "@/components/layouts/app-layout"
import { CitiesSection } from "@/components/app/settings/cities-section"
import listCities from "@/actions/settings/listCities"
import { getGoogleMapsClientConfig } from "@/lib/google-maps-client-config"
import { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const cities = await listCities()
  const googleMaps = getGoogleMapsClientConfig()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Cities", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <CitiesSection cities={cities} googleMaps={googleMaps} />
      </PageShell>
    </AppLayout>
  )
}
