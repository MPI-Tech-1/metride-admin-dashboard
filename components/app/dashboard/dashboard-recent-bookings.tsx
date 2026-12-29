import { formatDistanceToNow } from "date-fns"
import Link from "next/link"

import type { ListBookingDTO } from "@/actions/bookings/listBookings"
import { StatusBadge } from "@/components/app/common/status-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function DashboardRecentBookings({
  bookings,
}: {
  bookings: ListBookingDTO[]
}) {
  return (
    <Card className="gap-0 pb-0">
      <CardHeader className="flex flex-col gap-2 border-b sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-lg">Recent bookings</CardTitle>
          <CardDescription>Latest activity on the platform.</CardDescription>
        </div>
        <Button variant="outline" size="sm" className="shrink-0" asChild>
          <Link href="/booking">View all</Link>
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Customer</TableHead>
              <TableHead>Type</TableHead>
              <TableHead className="hidden md:table-cell">Route</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Driver</TableHead>
              <TableHead className="text-right">Booked</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {bookings.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-28 text-center text-muted-foreground"
                >
                  No bookings yet.
                </TableCell>
              </TableRow>
            ) : (
              bookings.map((booking) => (
                <TableRow
                  key={booking.identifier}
                  className="transition-colors hover:bg-muted/40"
                >
                  <TableCell>
                    <p className="leading-tight font-medium">
                      {booking.customer.firstName} {booking.customer.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {booking.customer.email}
                    </p>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {booking.typeOfBooking}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden max-w-[200px] md:table-cell">
                    <p className="line-clamp-1 text-xs">
                      {booking.departureLocation.name}
                    </p>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      → {booking.destinationLocation.name}
                    </p>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={booking.status} />
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    {booking.assignedDriver ? (
                      <span className="text-sm">
                        {booking.assignedDriver.firstName}{" "}
                        {booking.assignedDriver.lastName}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        Unassigned
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right text-xs text-muted-foreground tabular-nums">
                    {formatDistanceToNow(new Date(booking.createdAt), {
                      addSuffix: true,
                    })}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
