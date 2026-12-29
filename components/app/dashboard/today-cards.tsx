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
        hint={`${rides.sameTimeYesterday.toLocaleString("en-NG")} by this time yesterday`}
        icon={<IconCalendar />}
      />
      <MetricCard
        label="Deliveries requested"
        value={deliveries.value}
        trend={changeInPercent(deliveries)}
        hint={`${deliveries.sameTimeYesterday.toLocaleString("en-NG")} by this time yesterday`}
        icon={<IconPackage />}
      />
      <MetricCard
        label="Money collected"
        value={formatNaira(moneyCollected.value)}
        trend={changeInPercent(moneyCollected)}
        hint={`${formatNaira(moneyCollected.sameTimeYesterday)} by this time yesterday. Payments less refunds, not profit.`}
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
