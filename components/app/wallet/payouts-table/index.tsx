"use client"

import { DataTable } from "@/components/ui/data-table"
import { payoutsColumns } from "@/components/app/wallet/payouts-table/payouts-column"
import { DriverWithdrawalRequestDTO } from "@/actions/wallet/listDriverWithdrawalRequests"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import PaginationMeta from "@/types/pagination-meta"

interface PayoutsTableProps {
  withdrawalRequests: DriverWithdrawalRequestDTO[]
  paginationMeta: PaginationMeta
  toolbar?: React.ReactNode
}

export function PayoutsTable({
  withdrawalRequests,
  paginationMeta,
  toolbar,
}: PayoutsTableProps) {
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={withdrawalRequests}
      toolbar={toolbar}
      columns={payoutsColumns}
      paginationMeta={paginationMeta}
      {...pageNavigation}
    />
  )
}
