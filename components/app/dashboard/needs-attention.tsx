import Link from "next/link"
import { IconChevronRight, IconCircleCheck } from "@tabler/icons-react"

import type { NeedsAttention } from "@/actions/dashboard/operationsDashboard"
import { NEEDS_DRIVER } from "@/lib/bookings"

/** Each link opens a list with exactly as many rows as the count. */
const ITEMS: {
  name: keyof NeedsAttention
  one: string
  many: string
  href: string
}[] = [
  {
    name: "bookingsWithoutDriver",
    one: "booking needs a driver",
    many: "bookings need a driver",
    href: `/booking?status=${NEEDS_DRIVER}`,
  },
  {
    name: "deliveriesWithoutDriver",
    one: "delivery needs a driver",
    many: "deliveries need a driver",
    href: "/deliveries?status=searching",
  },
  {
    name: "driversAwaitingApproval",
    one: "driver is waiting for approval",
    many: "drivers are waiting for approval",
    href: "/driver?status=pending",
  },
  {
    name: "payoutRequests",
    one: "payout request to review",
    many: "payout requests to review",
    href: "/wallet/payouts?status=pending",
  },
  {
    name: "refundsDue",
    one: "refund to send",
    many: "refunds to send",
    href: "/deliveries?paymentStatus=refund-due",
  },
]

export function NeedsAttentionList({ counts }: { counts: NeedsAttention }) {
  const waiting = ITEMS.filter((item) => (counts[item.name] ?? 0) > 0)

  if (waiting.length === 0) {
    return (
      <p className="flex items-center gap-2 rounded-xl border bg-card px-5 py-4 text-sm">
        <IconCircleCheck aria-hidden className="size-5 text-success" />
        Nothing is waiting for you.
      </p>
    )
  }

  return (
    <ul className="divide-y overflow-hidden rounded-xl border bg-card">
      {waiting.map(({ name, one, many, href }) => {
        const count = counts[name]!
        return (
          <li key={name}>
            <Link
              href={href}
              className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
            >
              <span className="min-w-8 text-xl font-semibold text-warning tabular-nums">
                {count.toLocaleString("en-NG")}
              </span>
              <span className="flex-1 text-sm font-medium">
                {count === 1 ? one : many}
              </span>
              <IconChevronRight
                aria-hidden
                className="size-4 text-muted-foreground"
              />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
