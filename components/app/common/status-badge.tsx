import { Badge } from "@/components/ui/badge"

type StatusVariant = "success" | "warning" | "info" | "destructive" | "neutral"

/** The only place a status is given a colour. */
const STATUS_VARIANTS: Record<string, StatusVariant> = {
  // Bookings
  created: "neutral",
  "assigned-a-driver": "info",
  accepted: "info",
  completed: "success",
  cancelled: "destructive",
  // Trip progress
  "not-started": "neutral",
  "heading-to-pickup": "info",
  "picked-up": "info",
  "trip-ended": "success",
  // Deliveries
  "awaiting-payment": "warning",
  searching: "warning",
  assigned: "info",
  "at-pickup": "info",
  "in-transit": "info",
  delivered: "success",
  // Approvals
  pending: "warning",
  approved: "success",
  rejected: "destructive",
  // Money
  paid: "success",
  failed: "destructive",
  "refund-due": "warning",
  refunded: "neutral",
  credit: "success",
  debit: "destructive",
  // Accounts
  active: "success",
  inactive: "neutral",
}

export function statusLabel(status: string) {
  const words = status.replace(/[-_]+/g, " ").trim()
  return words.charAt(0).toUpperCase() + words.slice(1)
}

interface StatusBadgeProps {
  status: string
  /** Overrides the text derived from the status. */
  label?: string
  className?: string
}

/** Statuses missing from the map stay readable and use the neutral colour. */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <Badge variant={STATUS_VARIANTS[status] ?? "neutral"} className={className}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {label ?? statusLabel(status)}
    </Badge>
  )
}
