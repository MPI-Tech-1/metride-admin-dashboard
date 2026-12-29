import {
  IconArrowDown,
  IconArrowUp,
  IconCoin,
  IconCoinOff,
} from "@tabler/icons-react"

import type { WalletTransactionMetrics } from "@/actions/dashboard/getWalletTransactionMetrics"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"
import { formatNaira } from "@/lib/format-currency"

interface WalletMetricCardsProps {
  metrics: WalletTransactionMetrics
}

export function WalletMetricCards({ metrics }: WalletMetricCardsProps) {
  return (
    <MetricGrid>
      <MetricCard
        label="Credit transactions"
        value={metrics.totalCreditTransactionsForPastMonth}
        hint="Past month"
        icon={<IconArrowUp />}
      />
      <MetricCard
        label="Debit transactions"
        value={metrics.totalDebitTransactionsForPastMonth}
        hint="Past month"
        icon={<IconArrowDown />}
      />
      <MetricCard
        label="Total credited"
        value={formatNaira(metrics.totalCreditAmountForPastMonth)}
        hint="Past month"
        icon={<IconCoin />}
      />
      <MetricCard
        label="Total debited"
        value={formatNaira(metrics.totalDebitAmountForPastMonth)}
        hint="Past month"
        icon={<IconCoinOff />}
      />
    </MetricGrid>
  )
}
