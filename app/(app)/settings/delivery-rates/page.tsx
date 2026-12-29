export const dynamic = "force-dynamic"

import { listDeliveryRates } from "@/actions/settings/deliveryRates"
import { PageHeader } from "@/components/app/common/page-header"
import { PageShell } from "@/components/app/common/page-shell"
import { DeliveryRateForm } from "@/components/app/settings/delivery-rate-form"
import AppLayout from "@/components/layouts/app-layout"

export default async function Page() {
  const rates = await listDeliveryRates()

  return (
    <AppLayout
      breadcrumbs={[
        { title: "Settings", href: "#" },
        { title: "Delivery rates", href: "#" },
      ]}
    >
      <PageShell>
        <PageHeader
          title="Delivery rates"
          description="What senders pay for each vehicle. A change applies to new prices only; deliveries already requested keep theirs."
        />
        <div className="grid grid-cols-1 gap-6 @4xl/main:grid-cols-2">
          {rates.map(({ vehicleType, rate }) => (
            <DeliveryRateForm
              key={`${vehicleType}-${rate?.updatedAt}`}
              vehicleType={vehicleType}
              rate={rate}
            />
          ))}
        </div>
      </PageShell>
    </AppLayout>
  )
}
