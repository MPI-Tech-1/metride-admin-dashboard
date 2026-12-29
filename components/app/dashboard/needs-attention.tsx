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
    <ul className="grid grid-cols-1 gap-3 @md/main:grid-cols-2 @3xl/main:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
      {waiting.map(({ name, one, many, href }) => {
        const count = counts[name]!
        return (
          <li key={name}>
            <Link
              href={href}
              className="group flex h-full items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-xs transition-colors hover:border-foreground/25 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-warning/10 px-2 text-base font-semibold text-warning tabular-nums dark:bg-warning/15">
                {count.toLocaleString("en-NG")}
              </span>
              <span className="flex-1 text-sm leading-5 font-medium">
                {count === 1 ? one : many}
              </span>
              <IconChevronRight
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
