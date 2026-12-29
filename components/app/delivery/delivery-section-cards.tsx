import {
  IconClock,
  IconPackage,
  IconPackageOff,
  IconTruckDelivery,
} from "@tabler/icons-react"

import type { DeliveryMetrics } from "@/actions/deliveries/getDeliveryMetrics"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"

export function DeliverySectionCards({
  metrics,
}: {
  metrics: DeliveryMetrics
}) {
  return (
    <MetricGrid>
      <MetricCard
        label="Waiting for a driver"
        value={metrics.awaitingDriver}
        hint="No driver yet, or not accepted yet"
        icon={<IconClock />}
      />
      <MetricCard
        label="In progress"
        value={metrics.inProgress}
        hint="Accepted and on the way"
        icon={<IconTruckDelivery />}
      />
      <MetricCard
        label="Delivered"
        value={metrics.delivered}
        hint={`Of ${metrics.total.toLocaleString("en-NG")} requested in total`}
        icon={<IconPackage />}
      />
      <MetricCard
        label="Cancelled or failed"
        value={metrics.cancelled + metrics.failed}
        hint={`${metrics.cancelled.toLocaleString("en-NG")} cancelled, ${metrics.failed.toLocaleString("en-NG")} failed`}
        icon={<IconPackageOff />}
      />
    </MetricGrid>
  )
}
