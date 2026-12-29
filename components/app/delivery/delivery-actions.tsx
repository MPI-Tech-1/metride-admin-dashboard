"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import updateDelivery, {
  type DeliveryChange,
} from "@/actions/deliveries/updateDelivery"
import { AssignDeliveryDriverDialog } from "@/components/app/delivery/assign-delivery-driver-dialog"
import { ConfirmDeliveryActionDialog } from "@/components/app/delivery/confirm-delivery-action-dialog"
import { Button } from "@/components/ui/button"
import type { DeliveryDTO, DeliveryStatus } from "@/lib/deliveries"
import { formatNaira } from "@/lib/format-currency"

/** These mirror the backend rules, which have the final say. */
const REASSIGNABLE: DeliveryStatus[] = [
  "searching",
  "assigned",
  "accepted",
  "at-pickup",
]
const CANCELLABLE: DeliveryStatus[] = ["awaiting-payment", ...REASSIGNABLE]
const CARRYING: DeliveryStatus[] = ["picked-up", "in-transit"]

const NEXT_STEP: Partial<
  Record<
    DeliveryStatus,
    { status: "at-pickup" | "picked-up" | "in-transit"; label: string }
  >
> = {
  accepted: { status: "at-pickup", label: "Driver is at pickup" },
  "at-pickup": { status: "picked-up", label: "Package picked up" },
  "picked-up": { status: "in-transit", label: "On the way" },
}

type OpenDialog = "assign" | "cash" | "complete" | "fail" | "cancel" | "refund"

interface DeliveryActionsProps {
  delivery: DeliveryDTO
  /** Admin and Operations. */
  canManage: boolean
  /** Admin and Finance. */
  canRefund: boolean
}

export function DeliveryActions({
  delivery,
  canManage,
  canRefund,
}: DeliveryActionsProps) {
  const router = useRouter()
  const [dialog, setDialog] = useState<OpenDialog | null>(null)
  const [isSaving, startSaving] = useTransition()

  const { status, payment, driver } = delivery
  const nextStep = NEXT_STEP[status]
  const collectsCash =
    nextStep?.status === "picked-up" && payment.method === "cash"
  const isRefundDue = canRefund && payment.status === "refund-due"
  const amount = formatNaira(payment.amountDue)

  function run(change: DeliveryChange) {
    startSaving(async () => {
      const result = await updateDelivery(delivery.identifier, change)
      if (result.success) {
        toast.success(result.message)
        setDialog(null)
      } else {
        toast.error(result.message)
      }
      // After a failure too: someone else may have moved the delivery on.
      router.refresh()
    })
  }

  const dialogProps = { isSaving, onClose: () => setDialog(null) }

  return (
    <>
      {canManage && REASSIGNABLE.includes(status) ? (
        <Button
          variant={driver ? "outline" : "default"}
          onClick={() => setDialog("assign")}
          disabled={isSaving}
        >
          {driver ? "Change driver" : "Assign driver"}
        </Button>
      ) : null}
      {canManage && status === "assigned" ? (
        <Button
          variant="outline"
          onClick={() => run({ action: "accept" })}
          disabled={isSaving}
        >
          Accept for driver
        </Button>
      ) : null}
      {canManage && nextStep ? (
        <Button
          variant="outline"
          onClick={() =>
            collectsCash
              ? setDialog("cash")
              : run({ action: "progress", status: nextStep.status })
          }
          disabled={isSaving}
        >
          {nextStep.label}
        </Button>
      ) : null}
      {canManage && CARRYING.includes(status) ? (
        <>
          <Button onClick={() => setDialog("complete")} disabled={isSaving}>
            Mark delivered
          </Button>
          <Button
            variant="destructive"
            onClick={() => setDialog("fail")}
            disabled={isSaving}
          >
            Mark failed
          </Button>
        </>
      ) : null}
      {canManage && CANCELLABLE.includes(status) ? (
        <Button
          variant="destructive"
          onClick={() => setDialog("cancel")}
          disabled={isSaving}
        >
          Cancel delivery
        </Button>
      ) : null}
      {isRefundDue ? (
        <Button onClick={() => setDialog("refund")} disabled={isSaving}>
          Record refund
        </Button>
      ) : null}

      {dialog === "assign" ? (
        <AssignDeliveryDriverDialog
          {...dialogProps}
          deliveryIdentifier={delivery.identifier}
          currentDriverIdentifier={driver?.identifier ?? null}
          onAssign={(driverIdentifier) =>
            run({ action: "assign-driver", driverIdentifier })
          }
        />
      ) : null}
      {dialog === "cash" ? (
        <ConfirmDeliveryActionDialog
          {...dialogProps}
          title={`Has the driver received ${amount}?`}
          description="The sender pays in cash when the package is picked up. Confirm only after the driver has the money."
          confirmLabel="Cash received, picked up"
          onConfirm={() =>
            run({
              action: "progress",
              status: "picked-up",
              cashReceived: true,
            })
          }
        />
      ) : null}
      {dialog === "complete" ? (
        <ConfirmDeliveryActionDialog
          {...dialogProps}
          title="Mark as delivered without the code?"
          description="The driver normally enters the recipient's code. Only do this after confirming that the package arrived. The driver will be paid."
          confirmLabel="Mark delivered"
          needsReason
          onConfirm={({ reason }) => run({ action: "complete", reason })}
        />
      ) : null}
      {dialog === "fail" ? (
        <ConfirmDeliveryActionDialog
          {...dialogProps}
          title="Mark this delivery as failed?"
          description="Use this when the package was picked up but could not be delivered. The driver is paid for the trip unless you refund the sender. This cannot be undone."
          confirmLabel="Mark failed"
          isDestructive
          needsReason
          checkboxLabel={`Refund ${amount} to the sender`}
          onConfirm={({ reason, isChecked }) =>
            run({ action: "fail", reason, refundCustomer: isChecked })
          }
        />
      ) : null}
      {dialog === "cancel" ? (
        <ConfirmDeliveryActionDialog
          {...dialogProps}
          title="Cancel this delivery?"
          description={
            payment.status === "completed"
              ? `The sender has paid ${amount}, so a refund will be due. This cannot be undone.`
              : "The sender and the driver will be told. This cannot be undone."
          }
          confirmLabel="Cancel delivery"
          isDestructive
          needsReason
          onConfirm={({ reason }) => run({ action: "cancel", reason })}
        />
      ) : null}
      {dialog === "refund" ? (
        <ConfirmDeliveryActionDialog
          {...dialogProps}
          title={`Has ${formatNaira(payment.amountPaid)} been returned to the sender?`}
          description="This records a refund you have already sent. It does not move any money."
          confirmLabel="Refund sent"
          onConfirm={() => run({ action: "mark-refunded" })}
        />
      ) : null}
    </>
  )
}
