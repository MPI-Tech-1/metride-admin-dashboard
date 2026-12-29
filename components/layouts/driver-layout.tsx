import * as React from "react"

import { StatusBadge } from "@/components/app/common/status-badge"
import { DetailLayout } from "@/components/layouts/detail-layout"
import { DriverDetailDTO } from "@/actions/drivers/getDriver"

interface DriverLayoutProps {
  driverId: string
  activeTab: "overview" | "bookings" | "earnings" | "payouts"
  children: React.ReactNode
  driver: Pick<
    DriverDetailDTO,
    | "firstName"
    | "lastName"
    | "email"
    | "mobileNumber"
    | "status"
    | "driverDocument"
  >
  header?: React.ReactNode
}

const DriverLayout = ({
  driverId,
  activeTab,
  driver,
  children,
  header,
}: DriverLayoutProps) => {
  const driverTabs = [
    {
      href: `/driver/${driverId}`,
      title: "Overview",
      isActive: activeTab === "overview",
    },
    {
      href: `/driver/${driverId}/bookings`,
      title: "Bookings",
      isActive: activeTab === "bookings",
    },
    {
      href: `/driver/${driverId}/earnings`,
      title: "Earnings",
      isActive: activeTab === "earnings",
    },
    {
      href: `/driver/${driverId}/payouts`,
      title: "Payouts",
      isActive: activeTab === "payouts",
    },
  ]

  return (
    <DetailLayout
      person={{
        ...driver,
        photoUrl: driver.driverDocument.passportPhotographUrl,
      }}
      badge={<StatusBadge status={driver.status} />}
      actions={header}
      tabs={driverTabs}
    >
      {children}
    </DetailLayout>
  )
}

export default DriverLayout
