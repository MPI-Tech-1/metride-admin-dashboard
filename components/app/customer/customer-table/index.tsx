"use client"

import { DataTable } from "@/components/ui/data-table"
import { customerColumns } from "@/components/app/customer/customer-table/customer-table-column"
import { ListCustomerDTO } from "@/actions/customers/listCustomers"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import PaginationMeta from "@/types/pagination-meta"

interface CustomersTableProps {
  customers: ListCustomerDTO[]
  paginationMeta: PaginationMeta
}

export function CustomersTable({
  customers,
  paginationMeta,
}: CustomersTableProps) {
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={customers}
      columns={customerColumns}
      paginationMeta={paginationMeta}
      {...pageNavigation}
      getRowHref={(row) => `/customers/${row.identifier}`}
    />
  )
}
