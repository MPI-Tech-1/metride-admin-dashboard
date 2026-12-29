import {
  IconCircleCheck,
  IconCircleX,
  IconClockHour4,
} from "@tabler/icons-react"

import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"

interface WalletSectionCardsProps {
  pending: number
  completed: number
  failed: number
}

export function WalletTransactionSectionCards({
  pending,
  completed,
  failed,
}: WalletSectionCardsProps) {
  return (
    <MetricGrid className="@4xl/main:grid-cols-3">
      <MetricCard
        label="Pending payouts"
        value={pending}
        hint="Awaiting approval or rejection"
        icon={<IconClockHour4 />}
      />
      <MetricCard
        label="Completed transactions"
        value={completed}
        hint="Successfully processed"
        icon={<IconCircleCheck />}
      />
      <MetricCard
        label="Failed transactions"
        value={failed}
        hint="Rejected or unsuccessful"
        icon={<IconCircleX />}
      />
    </MetricGrid>
  )
}
