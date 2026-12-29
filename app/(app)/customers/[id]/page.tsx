import { SectionCard } from "@/components/app/common/section-card"
import { InfoItem } from "@/components/app/common/info-item"
import AppLayout from "@/components/layouts/app-layout"
import CustomerLayout from "@/components/layouts/customer-layout"
import { BreadcrumbItem } from "@/types/breadcrumb"
import getCustomer from "@/actions/customers/getCustomer"
import { EditCustomerModal } from "@/components/app/customers/edit-customer-modal"
import { format, formatDistanceToNow } from "date-fns"
import { IconUser, IconMail, IconPhone, IconClock } from "@tabler/icons-react"

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function Page({ params }: PageProps) {
  const { id } = await params
  const customer = await getCustomer(id)

  const breadcrumbs: BreadcrumbItem[] = [
    { title: "Customers", href: "/customers" },
    { title: "Customer Details", href: "#" },
  ]

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <CustomerLayout
        customerId={id}
        activeTab="overview"
        customer={{
          firstName: customer.firstName,
          lastName: customer.lastName,
          email: customer.email,
          mobileNumber: customer.mobileNumber,
        }}
        header={
          <EditCustomerModal
            customerId={id}
            customer={{
              firstName: customer.firstName,
              lastName: customer.lastName,
              email: customer.email,
              mobileNumber: customer.mobileNumber,
            }}
          />
        }
      >
        <SectionCard
          title="Personal information"
          description="Basic account details for this customer."
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            <InfoItem
              label="First Name"
              value={customer.firstName}
              icon={<IconUser size={16} />}
            />
            <InfoItem
              label="Last Name"
              value={customer.lastName}
              icon={<IconUser size={16} />}
            />
            <InfoItem
              label="Email Address"
              value={customer.email}
              icon={<IconMail size={16} />}
            />
            <InfoItem
              label="Mobile Number"
              value={customer.mobileNumber}
              icon={<IconPhone size={16} />}
            />
            <InfoItem
              label="Last Seen"
              value={
                customer.lastLoggedInAt
                  ? `${formatDistanceToNow(new Date(customer.lastLoggedInAt), { addSuffix: true })} · ${format(new Date(customer.lastLoggedInAt), "PPp")}`
                  : "Never logged in"
              }
              icon={<IconClock size={16} />}
            />
          </div>
        </SectionCard>
      </CustomerLayout>
    </AppLayout>
  )
}
