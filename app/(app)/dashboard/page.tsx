export const dynamic = "force-dynamic"

import { Suspense } from "react"
import { getServerSession } from "next-auth/next"

import {
  getDashboardSummary,
  getDashboardTrends,
  getRecentActivity,
} from "@/actions/dashboard/operationsDashboard"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import { SegmentedFilter } from "@/components/app/common/segmented-filter"
import { DashboardSection } from "@/components/app/dashboard/dashboard-section"
import { NeedsAttentionList } from "@/components/app/dashboard/needs-attention"
import { RecentActivity } from "@/components/app/dashboard/recent-activity"
import { TodayCards } from "@/components/app/dashboard/today-cards"
import { TrendCharts } from "@/components/app/dashboard/trend-charts"
import AppLayout from "@/components/layouts/app-layout"
import { authOptions } from "@/lib/auth"
import { ACTIVITY_TYPES, DEFAULT_TREND_DAYS, TREND_DAYS } from "@/lib/dashboard"
import { businessHour, formatToday } from "@/lib/format-date"
import { oneOf } from "@/lib/one-of"
import { normalizeRole } from "@/lib/permissions"

function greeting(name: string) {
  const hour = businessHour()
  const timeOfDay =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
  return `${timeOfDay}, ${name.split(" ")[0]}`
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ days?: string; activity?: string }>
}) {
  const params = await searchParams
  const session = await getServerSession(authOptions)
  const role = normalizeRole(session?.user?.role)
  const canSeeActivity = role === "admin" || role === "operations"
  const summary = getDashboardSummary()

  return (
    <AppLayout breadcrumbs={[{ title: "Dashboard", href: "#" }]}>
      <PageShell className="gap-8">
        <PageHeader
          title={greeting(session?.user?.name ?? "Admin")}
          description={formatToday()}
        />

        <DashboardSection
          title="Needs attention"
          data={summary}
          skeletonClassName="h-20 rounded-xl"
        >
          {({ needsAttention }) => (
            <NeedsAttentionList counts={needsAttention} />
          )}
        </DashboardSection>

        <DashboardSection
          title="Today"
          description="Compared with this time yesterday"
          data={summary}
          skeletonClassName="h-32 rounded-xl"
        >
          {({ today }) => <TodayCards today={today} />}
        </DashboardSection>

        <DashboardSection
          title="Trends"
          data={getDashboardTrends(
            oneOf(params.days, TREND_DAYS) ?? DEFAULT_TREND_DAYS
          )}
          skeletonClassName="h-96 rounded-xl"
          actions={
            <Suspense>
              <SegmentedFilter
                name="days"
                label="Period"
                defaultValue={DEFAULT_TREND_DAYS}
                options={TREND_DAYS.map((days) => ({
                  value: days,
                  label: `${days} days`,
                }))}
              />
            </Suspense>
          }
        >
          {(days) => <TrendCharts days={days} />}
        </DashboardSection>

        {canSeeActivity ? (
          <DashboardSection
            title="Recent activity"
            data={getRecentActivity(oneOf(params.activity, ACTIVITY_TYPES))}
            skeletonClassName="h-96 rounded-xl"
            actions={
              <Suspense>
                <SegmentedFilter
                  name="activity"
                  label="Type"
                  defaultValue="all"
                  options={[
                    { value: "all", label: "All" },
                    { value: "ride", label: "Rides" },
                    { value: "delivery", label: "Deliveries" },
                  ]}
                />
              </Suspense>
            }
          >
            {(activity) => <RecentActivity activity={activity} />}
          </DashboardSection>
        ) : null}
      </PageShell>
    </AppLayout>
  )
}
