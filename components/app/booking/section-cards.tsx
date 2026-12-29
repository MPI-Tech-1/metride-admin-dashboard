import {
  IconCalendar,
  IconCalendarCheck,
  IconCalendarX,
} from "@tabler/icons-react"

import type { BookingMetrics } from "@/actions/dashboard/getBookingMetrics"
import { MetricCard, MetricGrid } from "@/components/app/common/metric-card"

interface BookingSectionCardsProps {
  metrics: BookingMetrics
}

export function BookingSectionCards({ metrics }: BookingSectionCardsProps) {
  return (
    <MetricGrid className="@4xl/main:grid-cols-3">
      <MetricCard
        label="Total bookings"
        value={metrics.totalBookingsForPastMonth}
        hint="Past month"
        icon={<IconCalendar />}
      />
      <MetricCard
        label="Completed"
        value={metrics.totalCompletedBookingsForPastMonth}
        hint="Past month"
        icon={<IconCalendarCheck />}
      />
      <MetricCard
        label="Cancelled"
        value={metrics.totalCancelledBookingsForPastMonth}
        hint="Past month"
        icon={<IconCalendarX />}
      />
    </MetricGrid>
  )
}
