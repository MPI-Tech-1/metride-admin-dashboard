"use client"

import { useState } from "react"
import { SearchIcon } from "lucide-react"

import { FilterSelect } from "@/components/app/common/filter-select"
import { statusLabel } from "@/components/app/common/status-badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useUrlFilters } from "@/hooks/use-url-filters"
import {
  DELIVERY_STATUS_LABELS,
  DELIVERY_STATUSES,
  PAYMENT_METHODS,
  PAYMENT_STATUSES,
  VEHICLE_TYPES,
} from "@/lib/deliveries"

const FILTER_NAMES = [
  "search",
  "status",
  "vehicleType",
  "paymentMethod",
  "paymentStatus",
  "from",
  "to",
]

const toOptions = (values: readonly string[]) =>
  values.map((value) => ({ value, label: statusLabel(value) }))

export function DeliveryFilters() {
  const { searchParams, setFilters, isPending } = useUrlFilters()
  const isFiltered = FILTER_NAMES.some((name) => searchParams.get(name))
  const search = searchParams.get("search") ?? ""

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Keyed, so clearing the filters also empties the box. */}
      <SearchBox
        key={search}
        initialValue={search}
        onSearch={(value) => setFilters({ search: value })}
      />
      <FilterSelect
        name="status"
        label="Status"
        options={DELIVERY_STATUSES.map((status) => ({
          value: status,
          label: DELIVERY_STATUS_LABELS[status] ?? statusLabel(status),
        }))}
      />
      <FilterSelect
        name="vehicleType"
        label="Vehicle"
        options={toOptions(VEHICLE_TYPES)}
      />
      <FilterSelect
        name="paymentMethod"
        label="Pays by"
        options={toOptions(PAYMENT_METHODS)}
      />
      <FilterSelect
        name="paymentStatus"
        label="Payment"
        options={toOptions(PAYMENT_STATUSES)}
      />
      <DateFilter name="from" label="From" />
      <DateFilter name="to" label="To" />
      {isFiltered ? (
        <Button
          variant="ghost"
          disabled={isPending}
          onClick={() =>
            setFilters(
              Object.fromEntries(FILTER_NAMES.map((name) => [name, ""]))
            )
          }
        >
          Clear filters
        </Button>
      ) : null}
    </div>
  )
}

function SearchBox({
  initialValue,
  onSearch,
}: {
  initialValue: string
  onSearch: (value: string) => void
}) {
  const [value, setValue] = useState(initialValue)

  return (
    <form
      role="search"
      className="relative w-full sm:w-72"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(value.trim())
      }}
    >
      <SearchIcon
        aria-hidden
        className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        type="search"
        enterKeyHint="search"
        aria-label="Search deliveries"
        placeholder="Sender, recipient or phone"
        maxLength={100}
        className="bg-card pl-8"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </form>
  )
}

function DateFilter({ name, label }: { name: "from" | "to"; label: string }) {
  const { searchParams, setFilters } = useUrlFilters()
  const id = `delivery-${name}`

  return (
    <div className="flex items-center gap-1.5">
      <Label htmlFor={id} className="font-normal text-muted-foreground">
        {label}
      </Label>
      <Input
        id={id}
        type="date"
        className="w-40 bg-card"
        value={searchParams.get(name) ?? ""}
        onChange={(event) => setFilters({ [name]: event.target.value })}
      />
    </div>
  )
}
