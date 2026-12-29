import {
  IconCalendar,
  IconCash,
  IconPackage,
  IconSteeringWheel,
} from "@tabler/icons-react"

import type {
  DashboardSummary,
  DayComparison,
} from "@/actions/dashboard/operationsDashboard"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"
import { formatNaira } from "@/lib/format-currency"

/** A percentage of nothing, or of a refund, says nothing useful. */
function changeInPercent({ value, sameTimeYesterday }: DayComparison) {
  if (sameTimeYesterday <= 0) return null
  return ((value - sameTimeYesterday) / sameTimeYesterday) * 100
}

export function TodayCards({ today }: { today: DashboardSummary["today"] }) {
  const { rides, deliveries, moneyCollected, driversOnline } = today

  return (
    <MetricGrid>
      <MetricCard
        label="Rides booked"
        value={rides.value}
        trend={changeInPercent(rides)}
        hint={`vs ${rides.sameTimeYesterday.toLocaleString("en-NG")}`}
        icon={<IconCalendar />}
      />
      <MetricCard
        label="Deliveries requested"
        value={deliveries.value}
        trend={changeInPercent(deliveries)}
        hint={`vs ${deliveries.sameTimeYesterday.toLocaleString("en-NG")}`}
        icon={<IconPackage />}
      />
      <MetricCard
        label="Money collected, less refunds"
        value={formatNaira(moneyCollected.value)}
        trend={changeInPercent(moneyCollected)}
        hint={`vs ${formatNaira(moneyCollected.sameTimeYesterday)}`}
        icon={<IconCash />}
      />
      <MetricCard
        label="Drivers online now"
        value={driversOnline}
        hint="Approved and accepting work"
        icon={<IconSteeringWheel />}
      />
    </MetricGrid>
  )
}
