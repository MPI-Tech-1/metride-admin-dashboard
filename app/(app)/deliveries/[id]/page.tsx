export const dynamic = "force-dynamic"

import Link from "next/link"
import { notFound } from "next/navigation"
import { getServerSession } from "next-auth/next"

import getDelivery from "@/actions/deliveries/getDelivery"
import { InfoItem } from "@/components/app/common/info-item"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import { SectionCard } from "@/components/app/common/section-card"
import { StatusBadge, statusLabel } from "@/components/app/common/status-badge"
import { DeliveryActions } from "@/components/app/delivery/delivery-actions"
import { DeliveryHistory } from "@/components/app/delivery/delivery-history"
import { DeliveryMap } from "@/components/app/delivery/delivery-map"
import AppLayout from "@/components/layouts/app-layout"
import { authOptions } from "@/lib/auth"
import { DELIVERY_STATUS_LABELS } from "@/lib/deliveries"
import { formatNaira } from "@/lib/format-currency"
import { formatDateTime } from "@/lib/format-date"
import { formatDistance, formatDuration } from "@/lib/format-trip"
import { getGoogleMapsClientConfig } from "@/lib/google-maps-client-config"
import { isPathAllowedForRole, normalizeRole } from "@/lib/permissions"

function Row({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right tabular-nums">{children}</dd>
    </div>
  )
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const [delivery, session] = await Promise.all([
    getDelivery(id),
    getServerSession(authOptions),
  ])
  if (!delivery) notFound()

  const role = normalizeRole(session?.user?.role)
  const canManage = role === "admin" || role === "operations"
  const canRefund = role === "admin" || role === "finance"
  const { customer, driver, driverLocation, payment, price, recipient } =
    delivery
  const canOpenDriver = role ? isPathAllowedForRole("/driver", role) : false
  const vehicle = driver?.vehicle
  const vehicleName = [vehicle?.color, vehicle?.make, vehicle?.model]
    .filter(Boolean)
    .join(" ")

  return (
    <AppLayout
      breadcrumbs={[
        { title: "Deliveries", href: "/deliveries" },
        { title: "Delivery details", href: "#" },
      ]}
    >
      <PageShell>
        <PageHeader
          title="Delivery details"
          description={`Requested ${formatDateTime(delivery.createdAt)} · ID ${delivery.identifier.slice(0, 8)}`}
          badges={
            <StatusBadge
              status={delivery.status}
              label={DELIVERY_STATUS_LABELS[delivery.status]}
            />
          }
          actions={
            <DeliveryActions
              delivery={delivery}
              canManage={canManage}
              canRefund={canRefund}
            />
          }
        />

        {delivery.isCodeLocked ? (
          <div
            role="status"
            className="rounded-xl border bg-card px-4 py-3 text-sm"
          >
            <p className="font-medium text-warning">Delivery code locked</p>
            <p className="mt-1 text-muted-foreground">
              The driver entered the wrong code too many times. Call the
              recipient, then mark the delivery as delivered or failed.
            </p>
          </div>
        ) : null}
        {delivery.closingReason ? (
          <div className="rounded-xl border bg-card px-4 py-3 text-sm">
            <p className="font-medium">Reason given</p>
            <p className="mt-1 break-words text-muted-foreground">
              {delivery.closingReason}
            </p>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <SectionCard
              title="Route"
              description={`${formatDistance(delivery.distanceInMeters)} · about ${formatDuration(delivery.durationInSeconds)}`}
            >
              <div className="mb-4 grid gap-4 sm:grid-cols-2">
                <InfoItem label="Pickup" value={delivery.pickup.address} />
                <InfoItem label="Drop-off" value={delivery.dropoff.address} />
              </div>
              <DeliveryMap
                googleMaps={getGoogleMapsClientConfig()}
                pickup={delivery.pickup}
                dropoff={delivery.dropoff}
                driver={driverLocation}
              />
              {driverLocation ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  Driver last seen {formatDateTime(driverLocation.recordedAt)}
                </p>
              ) : null}
            </SectionCard>

            <SectionCard title="People">
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoItem
                  label="Sender"
                  value={
                    customer ? (
                      <>
                        {customer.firstName} {customer.lastName}
                        <PhoneLink number={customer.mobileNumber} />
                      </>
                    ) : (
                      "Deleted customer"
                    )
                  }
                />
                <InfoItem
                  label="Recipient"
                  value={
                    <>
                      {recipient.name}
                      <PhoneLink number={recipient.phone} />
                    </>
                  }
                />
                <InfoItem
                  label="Driver"
                  value={
                    driver ? (
                      <>
                        {canOpenDriver ? (
                          <Link
                            href={`/driver/${driver.identifier}`}
                            className="underline-offset-4 hover:underline"
                          >
                            {driver.firstName} {driver.lastName}
                          </Link>
                        ) : (
                          `${driver.firstName} ${driver.lastName}`
                        )}
                        <PhoneLink number={driver.mobileNumber} />
                      </>
                    ) : (
                      "No driver yet"
                    )
                  }
                />
                <InfoItem
                  label="Vehicle"
                  value={
                    <>
                      {vehicleName || statusLabel(delivery.vehicleType)}
                      {vehicle?.plateNumber ? (
                        <span className="block font-normal text-muted-foreground">
                          {vehicle.plateNumber}
                        </span>
                      ) : null}
                    </>
                  }
                />
              </div>
            </SectionCard>

            <SectionCard title="Package">
              <div className="grid gap-4 sm:grid-cols-3">
                <InfoItem
                  label="Size"
                  value={statusLabel(delivery.package.size)}
                />
                <InfoItem
                  label="Contents"
                  value={statusLabel(delivery.package.category)}
                />
                <InfoItem
                  label="Fragile"
                  value={delivery.package.isFragile ? "Yes" : "No"}
                />
              </div>
              {delivery.package.note ? (
                <div className="mt-4">
                  <InfoItem label="Note" value={delivery.package.note} />
                </div>
              ) : null}
            </SectionCard>
          </div>

          <div className="flex min-w-0 flex-col gap-6">
            <SectionCard title="Payment">
              <dl className="flex flex-col gap-3 text-sm">
                <Row label="Status">
                  <StatusBadge
                    status={payment.status}
                    label={payment.status === "completed" ? "Paid" : undefined}
                  />
                </Row>
                <Row label="Pays by">
                  {payment.method === "cash" ? "Cash at pickup" : "Card"}
                </Row>
                <Row label="Base price">{formatNaira(price.baseAmount)}</Row>
                <Row label="Distance">{formatNaira(price.distanceAmount)}</Row>
                {price.sizeAmount > 0 ? (
                  <Row label="Package size">
                    {formatNaira(price.sizeAmount)}
                  </Row>
                ) : null}
                {price.fragileAmount > 0 ? (
                  <Row label="Fragile">{formatNaira(price.fragileAmount)}</Row>
                ) : null}
                <div className="flex justify-between border-t pt-3 font-semibold">
                  <dt>Total</dt>
                  <dd className="tabular-nums">
                    {formatNaira(price.totalAmount)}
                  </dd>
                </div>
                {payment.paidAt ? (
                  <Row label="Paid">{formatDateTime(payment.paidAt)}</Row>
                ) : null}
                {payment.refundedAt ? (
                  <Row label="Refunded">
                    {formatDateTime(payment.refundedAt)}
                  </Row>
                ) : null}
                {delivery.driverSharePercentage !== null ? (
                  <Row label="Driver's share">
                    {delivery.driverSharePercentage}%
                  </Row>
                ) : null}
              </dl>
            </SectionCard>
            <SectionCard title="History">
              <DeliveryHistory events={delivery.events} />
            </SectionCard>
          </div>
        </div>
      </PageShell>
    </AppLayout>
  )
}

function PhoneLink({ number }: { number: string | null }) {
  if (!number) return null
  return (
    <a
      href={`tel:${number}`}
      className="block font-normal text-muted-foreground underline-offset-4 hover:underline"
    >
      {number}
    </a>
  )
}
