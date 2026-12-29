import Link from "next/link"

import type { Activity } from "@/actions/dashboard/operationsDashboard"
import { StatusBadge } from "@/components/app/common/status-badge"
import { Badge } from "@/components/ui/badge"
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
  ride: { label: "Ride", path: "/booking" },
  delivery: { label: "Delivery", path: "/deliveries" },
} as const

const deliveryLabels: Record<string, string | undefined> =
  DELIVERY_STATUS_LABELS

export function RecentActivity({ activity }: { activity: Activity[] }) {
  return (
    <div className="overflow-hidden rounded-xl border bg-card">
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
                  <Link
                    href={`${KINDS[item.type].path}/${item.identifier}`}
                    className="font-medium underline-offset-4 hover:underline"
                  >
                    {item.customerName ?? "Deleted customer"}
                  </Link>
                </TableCell>
                <TableCell>
                  <Badge variant="outline">{KINDS[item.type].label}</Badge>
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
