import type { DeliveryEvent } from "@/lib/deliveries"
import { formatDateTime } from "@/lib/format-date"
import { statusLabel } from "@/components/app/common/status-badge"

const EVENT_LABELS: Record<string, string> = {
  "awaiting-payment": "Requested, waiting for payment",
  searching: "Looking for a driver",
  assigned: "Driver assigned",
  accepted: "Accepted",
  declined: "Driver declined",
  "at-pickup": "Driver at pickup",
  "picked-up": "Package picked up",
  "in-transit": "On the way",
  refunded: "Refund recorded",
}

const ACTOR_LABELS: Record<DeliveryEvent["actorType"], string> = {
  customer: "Sender",
  driver: "Driver",
  admin: "Staff",
  system: "System",
}

/** Newest first, so the current state is at the top. */
export function DeliveryHistory({ events }: { events: DeliveryEvent[] }) {
  const newestFirst = [...events].reverse()

  return (
    <ol className="flex flex-col gap-4">
      {newestFirst.map((event, index) => (
        <li
          key={`${event.type}-${event.createdAt}-${index}`}
          className="flex gap-3"
        >
          <span
            aria-hidden
            className={`mt-1.5 size-2.5 shrink-0 rounded-full ${index === 0 ? "bg-primary" : "bg-border"}`}
          />
          <div className="min-w-0">
            <p className="text-sm font-medium">
              {EVENT_LABELS[event.type] ?? statusLabel(event.type)}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatDateTime(event.createdAt)} ·{" "}
              {ACTOR_LABELS[event.actorType]}
              {event.actorName ? ` (${event.actorName})` : ""}
            </p>
            {event.reason ? (
              <p className="mt-1 text-sm break-words">{event.reason}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
