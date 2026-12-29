export const dynamic = "force-dynamic"

import {
  parsePagination,
  type PaginationSearchParams,
} from "@/lib/parse-pagination"
import AppLayout from "@/components/layouts/app-layout"
import DriverLayout from "@/components/layouts/driver-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import getDriver from "@/actions/drivers/getDriver"
import countDriverTransactions from "@/actions/wallet/countDriverTransactions"
import listDriverTransactions from "@/actions/wallet/listDriverTransactions"
import { DriverTransactionsTable } from "@/components/app/wallet/driver-transactions-table"
import { WalletTransactionSectionCards } from "@/components/app/wallet/section-cards"

interface PageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<PaginationSearchParams>
}

export default async function Page({ params, searchParams }: PageProps) {
  const { id } = await params
  const pagination = parsePagination(await searchParams)
  const filter = {
    driverIdentifier: id,
    typeOfTransaction: "credit",
  } as const

  const [driver, { transactions, paginationMeta }, pending, completed, failed] =
    await Promise.all([
      getDriver(id),
      listDriverTransactions({ ...filter, ...pagination }),
      countDriverTransactions({ ...filter, status: "pending" }),
      countDriverTransactions({ ...filter, status: "completed" }),
      countDriverTransactions({ ...filter, status: "failed" }),
    ])

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Drivers", href: "/driver" },
    { title: "Driver Details", href: `/driver/${id}` },
    { title: "Earnings", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <DriverLayout
        driverId={id}
        activeTab="earnings"
        driver={{
          firstName: driver.firstName,
          lastName: driver.lastName,
          email: driver.email,
          mobileNumber: driver.mobileNumber,
          status: driver.status,
          driverDocument: driver.driverDocument,
        }}
      >
        <div className="flex flex-col gap-6">
          <WalletTransactionSectionCards
            pending={pending}
            completed={completed}
            failed={failed}
          />
          <DriverTransactionsTable
            transactions={transactions}
            paginationMeta={paginationMeta}
          />
        </div>
      </DriverLayout>
    </AppLayout>
  )
}
