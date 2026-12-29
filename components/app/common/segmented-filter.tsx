"use client"

import { useUrlFilters } from "@/hooks/use-url-filters"
import { cn } from "@/lib/utils"

interface SegmentedFilterProps {
  /** Name of the URL parameter. */
  name: string
  /** Names the group for screen readers. */
  label: string
  /** The value used when the URL has none. */
  defaultValue: string
  options: readonly { value: string; label: string }[]
}

/** A short set of choices shown side by side and kept in the URL. */
export function SegmentedFilter({
  name,
  label,
  defaultValue,
  options,
}: SegmentedFilterProps) {
  const { searchParams, setFilters, isPending } = useUrlFilters()
  const requested = searchParams.get(name)
  const current = options.some((option) => option.value === requested)
    ? requested
    : defaultValue

  return (
    <div
      role="group"
      aria-label={label}
      aria-busy={isPending}
      className="inline-flex h-9 w-fit items-center rounded-lg bg-muted p-1"
    >
      {options.map((option) => {
        const isCurrent = option.value === current
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isCurrent}
            onClick={() =>
              setFilters({
                [name]: option.value === defaultValue ? "" : option.value,
              })
            }
            className={cn(
              "h-full rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
              isCurrent && "bg-card text-foreground ring-1 ring-border"
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
