"use client"

import { DataTable } from "@/components/ui/data-table"
import { driverColumns } from "@/components/app/driver/driver-table/driver-table-column"
import { ListDriverDTO } from "@/actions/drivers/listDrivers"
import { usePageNavigation } from "@/hooks/use-page-navigation"
import PaginationMeta from "@/types/pagination-meta"

interface DriversTableProps {
  drivers: ListDriverDTO[]
  paginationMeta: PaginationMeta
}

export function DriversTable({ drivers, paginationMeta }: DriversTableProps) {
  const pageNavigation = usePageNavigation(paginationMeta.perPage)

  return (
    <DataTable
      data={drivers}
      columns={driverColumns}
      paginationMeta={paginationMeta}
      {...pageNavigation}
      getRowHref={(row) => `/driver/${row.identifier}`}
    />
  )
}
