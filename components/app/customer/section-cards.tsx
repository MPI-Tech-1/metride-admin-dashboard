import {
  IconUserCheck,
  IconUserOff,
  IconUserPlus,
  IconUsers,
} from "@tabler/icons-react"

import type { CustomerMetrics } from "@/actions/dashboard/getCustomerMetrics"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"

interface CustomerSectionCardsProps {
  metrics: CustomerMetrics
}

export function CustomerSectionCards({ metrics }: CustomerSectionCardsProps) {
  return (
    <MetricGrid>
      <MetricCard
        label="Total customers"
        value={metrics.totalCustomerCount}
        hint="All registered customers"
        icon={<IconUsers />}
      />
      <MetricCard
        label="Active this month"
        value={metrics.totalActiveCustomerForTheMonth}
        hint="Logged in within 30 days"
        icon={<IconUserCheck />}
      />
      <MetricCard
        label="New this month"
        value={metrics.totalNewCustomerForTheMonth}
        hint="Recently registered accounts"
        icon={<IconUserPlus />}
      />
      <MetricCard
        label="Inactive"
        value={metrics.totalInActiveCustomer}
        hint="No activity in 90+ days"
        icon={<IconUserOff />}
      />
    </MetricGrid>
  )
}
