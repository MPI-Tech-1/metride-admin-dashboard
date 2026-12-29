"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const MIN_REASON_LENGTH = 3
const MAX_REASON_LENGTH = 500

interface ConfirmDeliveryActionDialogProps {
  title: string
  description: string
  confirmLabel: string
  isDestructive?: boolean
  needsReason?: boolean
  /** Shows a checkbox whose value is passed to `onConfirm`. */
  checkboxLabel?: string
  isSaving: boolean
  onConfirm: (answer: { reason: string; isChecked: boolean }) => void
  onClose: () => void
}

/** Mount it to open it, so an earlier reason is never carried over. */
export function ConfirmDeliveryActionDialog({
  title,
  description,
  confirmLabel,
  isDestructive = false,
  needsReason = false,
  checkboxLabel,
  isSaving,
  onConfirm,
  onClose,
}: ConfirmDeliveryActionDialogProps) {
  const [reason, setReason] = useState("")
  const [isChecked, setIsChecked] = useState(false)
  const trimmed = reason.trim()
  const isReady = !needsReason || trimmed.length >= MIN_REASON_LENGTH

  return (
    <Dialog open onOpenChange={(open) => !open && !isSaving && onClose()}>
      <DialogContent showCloseButton={!isSaving}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {needsReason ? (
          <Field>
            <FieldLabel htmlFor="delivery-reason">Reason</FieldLabel>
            <Textarea
              id="delivery-reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={MAX_REASON_LENGTH}
              disabled={isSaving}
              autoFocus
            />
            <FieldDescription>Kept in the delivery history.</FieldDescription>
          </Field>
        ) : null}

        {checkboxLabel ? (
          <div className="flex items-center gap-2">
            <Checkbox
              id="delivery-option"
              checked={isChecked}
              onCheckedChange={(checked) => setIsChecked(checked === true)}
              disabled={isSaving}
            />
            <Label htmlFor="delivery-option">{checkboxLabel}</Label>
          </div>
        ) : null}

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isSaving}>
            Go back
          </Button>
          <Button
            variant={isDestructive ? "destructive" : "default"}
            onClick={() => onConfirm({ reason: trimmed, isChecked })}
            disabled={!isReady || isSaving}
          >
            {isSaving ? "Saving…" : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
