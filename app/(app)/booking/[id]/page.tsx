export const dynamic = "force-dynamic"

import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import { StatusBadge } from "@/components/app/common/status-badge"
import { format, formatDistanceToNow } from "date-fns"
import {
  IconArrowRight,
  IconClock,
  IconMapPin,
  IconRoute,
  IconStar,
} from "@tabler/icons-react"
import getBooking from "@/actions/bookings/getBooking"
import AppLayout from "@/components/layouts/app-layout"
import { BookingMap } from "@/components/app/booking/booking-map"
import { BookingDetailActions } from "@/components/app/booking/booking-detail-actions"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BreadcrumbItem } from "@/types/breadcrumb"
import { formatNaira } from "@/lib/format-currency"

interface PageProps {
  params: Promise<{ id: string }>
}

function formatDuration(seconds: number): string {
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters} m`
  return `${(meters / 1000).toFixed(1)} km`
}

function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number)
  const period = h >= 12 ? "PM" : "AM"
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, "0")} ${period}`
}

export default async function Page({ params }: PageProps) {
  const { id } = await params
  const booking = await getBooking(id)

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Bookings", href: "/booking" },
    { title: "Booking Details", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <PageShell>
        <PageHeader
          title="Booking details"
          description={`Created ${formatDistanceToNow(new Date(booking.createdAt), { addSuffix: true })}`}
          badges={
            <>
              <Badge variant="outline" className="font-mono">
                {booking.identifier.slice(0, 8)}…
              </Badge>
              <Badge variant="outline" className="capitalize">
                {booking.typeOfBooking}
              </Badge>
              <StatusBadge status={booking.status} />
              <StatusBadge status={booking.tripProgress} />
            </>
          }
          actions={
            <BookingDetailActions
              bookingIdentifier={booking.identifier}
              hasDriver={!!booking.assignedDriver}
              status={booking.status}
            />
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left column */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            {/* Route */}
            <Card>
              <CardHeader>
                <CardTitle>Route</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
                <div className="flex flex-1 flex-col gap-1">
                  <p className="text-xs text-muted-foreground">Departure</p>
                  <div className="flex items-start gap-2">
                    <IconMapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-success"
                    />
                    <div>
                      <p className="font-medium">
                        {booking.departureLocationName}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {booking.departureLocationType}
                      </p>
                    </div>
                  </div>
                </div>

                <IconArrowRight
                  size={18}
                  className="hidden shrink-0 self-center text-muted-foreground sm:block"
                />

                <div className="flex flex-1 flex-col gap-1">
                  <p className="text-xs text-muted-foreground">Destination</p>
                  <div className="flex items-start gap-2">
                    <IconMapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-destructive"
                    />
                    <div>
                      <p className="font-medium">
                        {booking.destinationLocationName}
                      </p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {booking.destinationLocationType}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:items-end">
                  <div className="flex items-center gap-1.5 text-sm">
                    <IconRoute size={14} className="text-muted-foreground" />
                    <span>
                      {formatDistance(booking.estimatedDistanceInMeters)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm">
                    <IconClock size={14} className="text-muted-foreground" />
                    <span>
                      {formatDuration(booking.estimatedDurationInSeconds)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reviews */}
            {booking.bookingReviews.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>
                    Reviews ({booking.bookingReviews.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {booking.bookingReviews.map((review) => (
                    <div
                      key={review.identifier}
                      className="flex flex-col gap-1.5"
                    >
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <IconStar
                            key={i}
                            size={14}
                            className={
                              i < review.rating
                                ? "fill-warning text-warning"
                                : "text-muted-foreground/30"
                            }
                          />
                        ))}
                        <span className="ml-1 text-xs text-muted-foreground">
                          {review.rating}/5
                        </span>
                      </div>
                      {review.review && (
                        <p className="text-sm text-muted-foreground">
                          "{review.review}"
                        </p>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Map */}
            <Card className="pb-0">
              <CardHeader>
                <CardTitle>GPS Map</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <BookingMap
                  departureCoordinates={booking.departureLocationGpsCoordinates}
                  destinationCoordinates={
                    booking.destinationLocationGpsCoordinates
                  }
                  gpsLogs={booking.bookingGpsLogs}
                />
                <div className="flex flex-wrap gap-4 px-5 py-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full bg-success" />
                    Departure
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full bg-destructive" />
                    Destination
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="inline-block h-3 w-3 rounded-full bg-info" />
                    GPS Logs
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-6">
            {/* Booking Info */}
            <Card>
              <CardHeader>
                <CardTitle>Booking Info</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Type</span>
                  <span className="capitalize">{booking.typeOfBooking}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <StatusBadge status={booking.status} />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Trip Progress</span>
                  <StatusBadge status={booking.tripProgress} />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Scheduled For</span>
                  <div className="flex flex-col items-end gap-0.5">
                    {booking.dateOfRide ? (
                      <>
                        <span className="font-medium">
                          {format(
                            new Date(booking.dateOfRide),
                            "EEE, MMM d, yyyy"
                          )}
                        </span>
                        {booking.timeOfRide && (
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <IconClock size={11} />
                            {formatTime(booking.timeOfRide)}
                          </span>
                        )}
                      </>
                    ) : (
                      <span>—</span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recurring</span>
                  <span>{booking.isRecurringBooking ? "Yes" : "No"}</span>
                </div>
                {booking.isRecurringBooking &&
                  booking.recurringBookingDates.days && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Days</span>
                      <span>
                        {booking.recurringBookingDates.days
                          .map((d) => d.slice(0, 3))
                          .join(", ")}
                      </span>
                    </div>
                  )}
              </CardContent>
            </Card>

            {/* Assigned Driver */}
            <Card>
              <CardHeader>
                <CardTitle>Assigned Driver</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                {booking.assignedDriver ? (
                  <div className="flex flex-col gap-1">
                    <p className="font-medium">
                      {booking.assignedDriver.firstName}{" "}
                      {booking.assignedDriver.lastName}
                    </p>
                    <p className="text-muted-foreground">
                      {booking.assignedDriver.email}
                    </p>
                  </div>
                ) : (
                  <p className="text-muted-foreground">No driver assigned</p>
                )}
              </CardContent>
            </Card>

            {/* Payment */}
            <Card>
              <CardHeader>
                <CardTitle>Payment</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Timing</span>
                  <span>
                    {booking.paymentTiming === "pay_now"
                      ? "Pays upfront"
                      : "Pays on arrival"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment Status</span>
                  <StatusBadge
                    status={
                      booking.bookingPayment.amountPaid > 0 ? "paid" : "pending"
                    }
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Price</span>
                  <span>{formatNaira(booking.bookingPayment.basePrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span
                    className={
                      booking.bookingPayment.discountAmount > 0
                        ? "text-success"
                        : ""
                    }
                  >
                    -{formatNaira(booking.bookingPayment.discountAmount)}
                  </span>
                </div>
                <div className="flex justify-between border-t pt-3 font-semibold">
                  <span>Amount Paid</span>
                  <span>{formatNaira(booking.bookingPayment.amountPaid)}</span>
                </div>
              </CardContent>
            </Card>

            {/* Ride Type */}
            <Card>
              <CardHeader>
                <CardTitle>Ride Type</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm">
                <div>
                  <p className="font-medium">{booking.rideType.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {booking.rideType.description}
                  </p>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seats</span>
                  <span>{booking.rideType.numberOfSeats}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Price / km</span>
                  <span>{formatNaira(booking.rideType.pricePerKilometer)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Price</span>
                  <span>{formatNaira(booking.rideType.basePrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Minimum Price</span>
                  <span>{formatNaira(booking.rideType.minimumPrice)}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </PageShell>
    </AppLayout>
  )
}
