import type {
  DashboardMetric,
  DashboardOverview,
} from "@/actions/dashboard/getDashboardOverview"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"
import {
  IconCalendarCheck,
  IconCar,
  IconClockCancel,
  IconClockHour4,
  IconRoute,
  IconUserCheck,
  IconUserCog,
  IconUserOff,
  IconUserPlus,
  IconUsers,
} from "@tabler/icons-react"

function SectionBlock({
  title,
  note,
  columns,
  children,
}: {
  title: string
  note: string
  columns: 4 | 5
  children: React.ReactNode
}) {
  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{note}</p>
      </div>
      <MetricGrid
        className={
          columns === 5
            ? "grid-cols-2 gap-3 @4xl/main:grid-cols-5"
            : "grid-cols-2 gap-3"
        }
      >
        {children}
      </MetricGrid>
    </section>
  )
}

function OverviewMetric({
  metric,
  ...props
}: {
  label: string
  metric: DashboardMetric
  icon: React.ReactNode
  lowerIsBetter?: boolean
}) {
  return (
    <MetricCard
      value={metric.value}
      trend={metric.changePercentVsPreviousPeriod}
      {...props}
    />
  )
}

export function DashboardOverviewPanels({
  overview,
}: {
  overview: DashboardOverview
}) {
  const { bookings, drivers, customers } = overview

  return (
    <div className="flex flex-col gap-8">
      <SectionBlock title="Bookings" columns={5} note={bookings.comparisonNote}>
        <OverviewMetric
          label="Total"
          metric={bookings.total}
          icon={<IconCalendarCheck />}
        />
        <OverviewMetric
          label="Completed"
          metric={bookings.completed}
          icon={<IconCalendarCheck />}
        />
        <OverviewMetric
          label="Awaiting driver"
          metric={bookings.pendingAwaitingDriverAssignment}
          icon={<IconClockHour4 />}
        />
        <OverviewMetric
          label="In progress"
          metric={bookings.inProgress}
          icon={<IconRoute />}
        />
        <OverviewMetric
          label="Cancelled"
          metric={bookings.cancelled}
          lowerIsBetter
          icon={<IconClockCancel />}
        />
      </SectionBlock>

      <SectionBlock title="Drivers" columns={5} note={drivers.comparisonNote}>
        <OverviewMetric
          label="Total"
          metric={drivers.total}
          icon={<IconCar />}
        />
        <OverviewMetric
          label="Active (24h)"
          metric={drivers.activeLast24Hours}
          icon={<IconUserCheck />}
        />
        <OverviewMetric
          label="Approved"
          metric={drivers.approved}
          icon={<IconUserCog />}
        />
        <OverviewMetric
          label="Pending approval"
          metric={drivers.pendingApproval}
          icon={<IconClockHour4 />}
        />
        <OverviewMetric
          label="Rejected"
          metric={drivers.rejected}
          lowerIsBetter
          icon={<IconClockCancel />}
        />
      </SectionBlock>

      <SectionBlock
        title="Customers"
        columns={4}
        note={customers.comparisonNote}
      >
        <OverviewMetric
          label="Total"
          metric={customers.total}
          icon={<IconUsers />}
        />
        <OverviewMetric
          label="Active (30d)"
          metric={customers.activeLast30Days}
          icon={<IconUserCheck />}
        />
        <OverviewMetric
          label="New this month"
          metric={customers.newThisCalendarMonth}
          icon={<IconUserPlus />}
        />
        <OverviewMetric
          label="Inactive (90d+)"
          metric={customers.inactive90PlusDays}
          lowerIsBetter
          icon={<IconUserOff />}
        />
      </SectionBlock>
    </div>
  )
}
