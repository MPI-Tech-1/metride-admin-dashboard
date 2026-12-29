import * as React from "react"

import { DetailLayout } from "@/components/layouts/detail-layout"
import { CustomerDetailDTO } from "@/actions/customers/getCustomer"

interface CustomerLayoutProps {
  customerId: string
  activeTab: "overview" | "bookings"
  customer: Pick<
    CustomerDetailDTO,
    "firstName" | "lastName" | "email" | "mobileNumber"
  >
  children: React.ReactNode
  header?: React.ReactNode
}

const CustomerLayout = ({
  customerId,
  activeTab,
  customer,
  children,
  header,
}: CustomerLayoutProps) => {
  const tabs = [
    {
      href: `/customers/${customerId}`,
      title: "Overview",
      isActive: activeTab === "overview",
    },
    {
      href: `/customers/${customerId}/bookings`,
      title: "Bookings",
      isActive: activeTab === "bookings",
    },
  ]

  return (
    <DetailLayout person={customer} actions={header} tabs={tabs}>
      {children}
    </DetailLayout>
  )
}

export default CustomerLayout
