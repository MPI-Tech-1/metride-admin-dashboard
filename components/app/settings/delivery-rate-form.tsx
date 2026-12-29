"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { saveDeliveryRate } from "@/actions/settings/deliveryRates"
import { StatusBadge, statusLabel } from "@/components/app/common/status-badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import type { DeliveryRate, VehicleDeliveryRate } from "@/lib/deliveries"
import { formatNaira } from "@/lib/format-currency"
import { formatDateTime } from "@/lib/format-date"

type AmountName = Exclude<keyof DeliveryRate, "isActive" | "updatedAt">

/** The largest amounts, in kobo, are the ones the API accepts. */
const AMOUNTS: { name: AmountName; label: string; max: number }[] = [
  { name: "basePrice", label: "Base price", max: 100_000_000 },
  { name: "pricePerKilometer", label: "Price per km", max: 1_000_000 },
  { name: "mediumSurcharge", label: "Extra for medium", max: 100_000_000 },
  { name: "largeSurcharge", label: "Extra for large", max: 100_000_000 },
  { name: "fragileSurcharge", label: "Extra for fragile", max: 100_000_000 },
]

/** The sample trip that shows what the typed amounts add up to. */
const EXAMPLE_KILOMETERS = 5

type FormState = Record<AmountName, string> & { isActive: boolean }

function toForm(rate: DeliveryRate | null): FormState {
  const amounts = Object.fromEntries(
    AMOUNTS.map(({ name }) => [name, rate ? String(rate[name] / 100) : ""])
  ) as Record<AmountName, string>
  return { ...amounts, isActive: rate?.isActive ?? true }
}

function toKobo(naira: string): number | null {
  const cleaned = naira.replace(/,/g, "").trim()
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null
  return Math.round(Number(cleaned) * 100)
}

export function DeliveryRateForm({ vehicleType, rate }: VehicleDeliveryRate) {
  const router = useRouter()
  const saved = toForm(rate)
  const [form, setForm] = useState(saved)
  const [isSaving, startSaving] = useTransition()

  const vehicle = statusLabel(vehicleType)
  const isDirty = JSON.stringify(form) !== JSON.stringify(saved)
  const base = toKobo(form.basePrice)
  const perKilometer = toKobo(form.pricePerKilometer)

  function save(event: React.FormEvent) {
    event.preventDefault()
    const amounts = {} as Record<AmountName, number>
    for (const { name, label, max } of AMOUNTS) {
      const amount = toKobo(form[name])
      if (amount === null) {
        toast.error(`${label}: enter an amount in naira, or 0.`)
        return
      }
      if (amount > max) {
        toast.error(`${label} cannot be more than ${formatNaira(max)}.`)
        return
      }
      amounts[name] = amount
    }
    startSaving(async () => {
      const result = await saveDeliveryRate(vehicleType, {
        ...amounts,
        isActive: form.isActive,
      })
      if (!result.success) {
        toast.error(result.message)
        return
      }
      toast.success(`${vehicle} rate saved.`)
      router.refresh()
    })
  }

  return (
    <form onSubmit={save} noValidate>
      <Card className="h-full">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <CardTitle>{vehicle}</CardTitle>
            <StatusBadge
              status={rate?.isActive ? "active" : "inactive"}
              label={
                !rate ? "Not set" : rate.isActive ? "Offered" : "Not offered"
              }
            />
          </div>
          <CardDescription>
            {base !== null && perKilometer !== null
              ? `A small package over ${EXAMPLE_KILOMETERS} km costs ${formatNaira(base + perKilometer * EXAMPLE_KILOMETERS)}.`
              : "Enter a base price and a price per km."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {AMOUNTS.map(({ name, label }) => (
              <Field key={name}>
                <FieldLabel htmlFor={`${vehicleType}-${name}`}>
                  {label} (₦)
                </FieldLabel>
                <Input
                  id={`${vehicleType}-${name}`}
                  inputMode="decimal"
                  autoComplete="off"
                  value={form[name]}
                  onChange={(event) =>
                    setForm({ ...form, [name]: event.target.value })
                  }
                  disabled={isSaving}
                />
              </Field>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Checkbox
              id={`${vehicleType}-active`}
              checked={form.isActive}
              onCheckedChange={(checked) =>
                setForm({ ...form, isActive: checked === true })
              }
              disabled={isSaving}
            />
            <FieldLabel htmlFor={`${vehicleType}-active`}>
              Offer {vehicleType} deliveries to customers
            </FieldLabel>
          </div>
        </CardContent>
        <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
          <span className="text-xs text-muted-foreground">
            {rate ? `Updated ${formatDateTime(rate.updatedAt)}` : "Never saved"}
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setForm(saved)}
              disabled={isSaving || !isDirty}
            >
              Reset
            </Button>
            <Button type="submit" disabled={isSaving || !isDirty}>
              {isSaving ? "Saving…" : "Save"}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  )
}
