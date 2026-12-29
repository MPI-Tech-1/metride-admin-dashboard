import { IconCar, IconPackage } from "@tabler/icons-react"

import type { Activity } from "@/actions/dashboard/operationsDashboard"
import { PersonCell } from "@/components/app/common/person-cell"
import { StatusBadge } from "@/components/app/common/status-badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DELIVERY_STATUS_LABELS } from "@/lib/deliveries"
import { formatDateTime } from "@/lib/format-date"

const KINDS = {
  ride: { label: "Ride", icon: IconCar, path: "/booking" },
  delivery: { label: "Delivery", icon: IconPackage, path: "/deliveries" },
} as const

const deliveryLabels: Record<string, string | undefined> =
  DELIVERY_STATUS_LABELS

function ActivityKind({ type }: { type: Activity["type"] }) {
  const { label, icon: Icon } = KINDS[type]
  return (
    <span className="flex items-center gap-1.5">
      <Icon aria-hidden className="size-4 text-muted-foreground" />
      {label}
    </span>
  )
}

export function RecentActivity({ activity }: { activity: Activity[] }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-xs">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Customer</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Route</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Driver</TableHead>
            <TableHead className="text-right">Requested</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {activity.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-28 text-center text-muted-foreground"
              >
                Nothing here yet.
              </TableCell>
            </TableRow>
          ) : (
            activity.map((item) => (
              <TableRow key={item.identifier}>
                <TableCell>
                  <PersonCell
                    name={item.customerName ?? "Deleted customer"}
                    href={`${KINDS[item.type].path}/${item.identifier}`}
                  />
                </TableCell>
                <TableCell>
                  <ActivityKind type={item.type} />
                </TableCell>
                <TableCell>
                  <div className="max-w-60 min-w-36">
                    <p className="truncate">{item.from}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      to {item.to}
                    </p>
                  </div>
                </TableCell>
                <TableCell>
                  <StatusBadge
                    status={item.status}
                    label={
                      item.type === "delivery"
                        ? deliveryLabels[item.status]
                        : undefined
                    }
                  />
                </TableCell>
                <TableCell
                  className={
                    item.driverName ? undefined : "text-muted-foreground"
                  }
                >
                  {item.driverName ?? "Unassigned"}
                </TableCell>
                <TableCell className="text-right whitespace-nowrap text-muted-foreground tabular-nums">
                  {formatDateTime(item.createdAt)}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  )
}
