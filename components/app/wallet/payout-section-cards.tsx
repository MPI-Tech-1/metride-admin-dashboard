import {
  IconCircleCheck,
  IconCircleX,
  IconClock,
  IconCoin,
} from "@tabler/icons-react"

import type { PayoutMetrics } from "@/actions/dashboard/getPayoutMetrics"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"
import { formatNaira } from "@/lib/format-currency"

interface PayoutSectionCardsProps {
  metrics: PayoutMetrics
}

export function PayoutSectionCards({ metrics }: PayoutSectionCardsProps) {
  return (
    <MetricGrid>
      <MetricCard
        label="Pending"
        value={metrics.totalPendingPayouts}
        hint="Awaiting approval"
        icon={<IconClock />}
      />
      <MetricCard
        label="Approved"
        value={metrics.totalApprovedPayoutsForPastMonth}
        hint="Past month"
        icon={<IconCircleCheck />}
      />
      <MetricCard
        label="Rejected"
        value={metrics.totalRejectedPayoutsForPastMonth}
        hint="Past month"
        icon={<IconCircleX />}
      />
      <MetricCard
        label="Amount paid out"
        value={formatNaira(metrics.totalApprovedPayoutAmountForPastMonth)}
        hint="Past month"
        icon={<IconCoin />}
      />
    </MetricGrid>
  )
}
