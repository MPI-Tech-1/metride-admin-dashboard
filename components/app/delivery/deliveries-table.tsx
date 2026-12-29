"use client"

import type { ColumnDef } from "@tanstack/react-table"

import { PersonCell } from "@/components/app/common/person-cell"
import { StatusBadge } from "@/components/app/common/status-badge"
import { DataTable } from "@/components/ui/data-table"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import { DELIVERY_STATUS_LABELS, type DeliveryDTO } from "@/lib/deliveries"
import { formatNaira } from "@/lib/format-currency"
import { formatDateTime } from "@/lib/format-date"
import type PaginationMeta from "@/types/pagination-meta"

const columns: ColumnDef<DeliveryDTO>[] = [
  {
    id: "Sender",
    accessorKey: "customer",
    header: "Sender",
    cell: ({ row }) => {
      const { customer, identifier } = row.original
      return (
        <PersonCell
          name={
            customer
              ? `${customer.firstName} ${customer.lastName}`
              : "Deleted customer"
          }
          detail={customer?.mobileNumber ?? customer?.email}
          href={`/deliveries/${identifier}`}
        />
      )
    },
  },
  {
    id: "Recipient",
    accessorKey: "recipient",
    header: "Recipient",
    cell: ({ row }) => (
      <div className="min-w-32">
        <p>{row.original.recipient.name}</p>
        <p className="text-xs text-muted-foreground">
          {row.original.recipient.phone}
        </p>
      </div>
    ),
  },
  {
    id: "Route",
    accessorKey: "pickup",
    header: "Route",
    cell: ({ row }) => (
      <div className="max-w-60 min-w-40">
        <p className="truncate">{row.original.pickup.address}</p>
        <p className="truncate text-xs text-muted-foreground">
          to {row.original.dropoff.address}
        </p>
      </div>
    ),
  },
  {
    id: "Status",
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge
        status={row.original.status}
        label={DELIVERY_STATUS_LABELS[row.original.status]}
      />
    ),
  },
  {
    id: "Driver",
    accessorKey: "driver",
    header: "Driver",
    cell: ({ row }) => {
      const { driver, vehicleType } = row.original
      return (
        <div className="min-w-24">
          <p className={driver ? undefined : "text-muted-foreground"}>
            {driver ? `${driver.firstName} ${driver.lastName}` : "Unassigned"}
          </p>
          <p className="text-xs text-muted-foreground capitalize">
            {vehicleType}
          </p>
        </div>
      )
    },
  },
  {
    id: "Payment",
    accessorKey: "payment",
    header: "Payment",
    cell: ({ row }) => {
      const { payment, price } = row.original
      return (
        <div className="flex min-w-36 flex-col items-start gap-1">
          <div className="flex items-center gap-2">
            <span className="font-medium tabular-nums">
              {formatNaira(price.totalAmount)}
            </span>
            <StatusBadge
              status={payment.status}
              label={payment.status === "completed" ? "Paid" : undefined}
            />
          </div>
          <p className="text-xs text-muted-foreground capitalize">
            {payment.method}
          </p>
        </div>
      )
    },
  },
  {
    id: "Requested",
    accessorKey: "createdAt",
    header: "Requested",
    cell: ({ row }) => (
      <span className="whitespace-nowrap text-muted-foreground">
        {formatDateTime(row.original.createdAt)}
      </span>
    ),
  },
]

export function DeliveriesTable({
  deliveries,
  paginationMeta,
  toolbar,
}: {
  deliveries: DeliveryDTO[]
  paginationMeta: PaginationMeta
  toolbar?: React.ReactNode
}) {
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={deliveries}
      toolbar={toolbar}
      columns={columns}
      paginationMeta={paginationMeta}
      {...pageNavigation}
      initialColumnVisibility={{ Recipient: false }}
      getRowHref={(delivery) => `/deliveries/${delivery.identifier}`}
    />
  )
}
