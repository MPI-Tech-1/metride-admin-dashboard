"use client"

import { useEffect, useState } from "react"
import { CheckIcon, Loader2Icon } from "lucide-react"

import listAvailableDrivers, {
  type ListAvailableDriversResult,
} from "@/actions/deliveries/listAvailableDrivers"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { formatDistance } from "@/lib/format-trip"
import { cn } from "@/lib/utils"

interface AssignDeliveryDriverDialogProps {
  deliveryIdentifier: string
  currentDriverIdentifier: string | null
  isSaving: boolean
  onAssign: (driverIdentifier: string) => void
  onClose: () => void
}

/** Mount it to open it, so each opening loads the drivers who are free now. */
export function AssignDeliveryDriverDialog({
  deliveryIdentifier,
  currentDriverIdentifier,
  isSaving,
  onAssign,
  onClose,
}: AssignDeliveryDriverDialogProps) {
  const [result, setResult] = useState<ListAvailableDriversResult | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  useEffect(() => {
    let isCurrent = true
    listAvailableDrivers(deliveryIdentifier).then((loaded) => {
      if (isCurrent) setResult(loaded)
    })
    return () => {
      isCurrent = false
    }
  }, [deliveryIdentifier])

  const drivers = result?.success
    ? result.drivers.filter(
        (driver) => driver.identifier !== currentDriverIdentifier
      )
    : []

  return (
    <Dialog open onOpenChange={(open) => !open && !isSaving && onClose()}>
      <DialogContent className="sm:max-w-md" showCloseButton={!isSaving}>
        <DialogHeader>
          <DialogTitle>
            {currentDriverIdentifier ? "Change driver" : "Assign a driver"}
          </DialogTitle>
          <DialogDescription>
            Drivers who are online, free and have the right vehicle, nearest
            first. The driver still has to accept.
          </DialogDescription>
        </DialogHeader>

        <div className="max-h-72 overflow-y-auto rounded-lg border">
          {!result ? (
            <p className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
              <Loader2Icon aria-hidden className="size-4 animate-spin" />
              Loading drivers…
            </p>
          ) : drivers.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">
              {result.success
                ? "No other driver is free right now. Try again in a few minutes."
                : result.message}
            </p>
          ) : (
            <ul className="divide-y">
              {drivers.map((driver) => {
                const isSelected = selected === driver.identifier
                return (
                  <li key={driver.identifier}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      disabled={isSaving}
                      onClick={() => setSelected(driver.identifier)}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none",
                        isSelected && "bg-muted"
                      )}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium">
                          {driver.firstName} {driver.lastName}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {driver.mobileNumber}
                        </span>
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {driver.distanceToPickupInMeters === null
                          ? "Location unknown"
                          : `${formatDistance(Math.round(driver.distanceToPickupInMeters))} away`}
                      </span>
                      <CheckIcon
                        aria-hidden
                        className={cn(
                          "size-4 shrink-0 text-primary",
                          !isSelected && "invisible"
                        )}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Close
          </Button>
          <Button
            onClick={() => selected && onAssign(selected)}
            disabled={!selected || isSaving}
          >
            {isSaving ? "Assigning…" : "Assign driver"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
