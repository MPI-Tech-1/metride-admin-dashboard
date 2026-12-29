export const dynamic = "force-dynamic"

import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import Link from "next/link"

import getDriverOnlineRewardSettings from "@/actions/settings/getDriverOnlineRewardSettings"
import { DriverOnlineRewardSettingsForm } from "@/components/app/settings/driver-online-reward-settings-form"
import AppLayout from "@/components/layouts/app-layout"
import type { BreadcrumbItem } from "@/types/breadcrumb"

export default async function Page() {
  const settings = await getDriverOnlineRewardSettings()

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Settings", href: "#" },
    { title: "Online reward", href: "/settings/driver-online-reward" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Driver online reward"
          description={
            <>
              Reward drivers for staying online during a daily time window.
              Amounts are stored in kobo and shown in naira.{" "}
              <Link
                href="/drivers/online-rewards"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                View paid rewards
              </Link>
            </>
          }
        />
        <DriverOnlineRewardSettingsForm
          key={settings.updatedAt}
          settings={settings}
        />
      </PageShell>
    </AppLayout>
  )
}
