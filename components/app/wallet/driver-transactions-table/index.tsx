"use client"

import { DataTable } from "@/components/ui/data-table"
import { driverTransactionColumns } from "@/components/app/wallet/driver-transactions-table/driver-transactions-column"
import { DriverWalletTransactionDTO } from "@/actions/wallet/listDriverTransactions"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import PaginationMeta from "@/types/pagination-meta"

interface DriverTransactionsTableProps {
  transactions: DriverWalletTransactionDTO[]
  paginationMeta: PaginationMeta
}

export function DriverTransactionsTable({
  transactions,
  paginationMeta,
}: DriverTransactionsTableProps) {
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={transactions}
      columns={driverTransactionColumns}
      paginationMeta={paginationMeta}
      {...pageNavigation}
    />
  )
}
