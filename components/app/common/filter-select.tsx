"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useUrlFilters } from "@/hooks/use-url-filters"

/** Radix does not allow an empty option value. */
const ALL = "all"

interface FilterSelectProps {
  /** Name of the URL parameter. */
  name: string
  /** What is filtered, such as "Status". Also names the control for screen readers. */
  label: string
  options: readonly { value: string; label: string }[]
}

export function FilterSelect({ name, label, options }: FilterSelectProps) {
  const { searchParams, setFilters, isPending } = useUrlFilters()
  const current = searchParams.get(name)
  const value = options.some((option) => option.value === current)
    ? current!
    : ALL

  return (
    <Select
      value={value}
      onValueChange={(next) => setFilters({ [name]: next === ALL ? "" : next })}
      disabled={isPending}
    >
      <SelectTrigger aria-label={label} className="bg-card">
        <SelectValue />
      </SelectTrigger>
      <SelectContent position="popper">
        <SelectItem value={ALL}>{label}: all</SelectItem>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
