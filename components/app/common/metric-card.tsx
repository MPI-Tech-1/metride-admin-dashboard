import {
  IconMinus,
  IconTrendingDown,
  IconTrendingUp,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

function TrendBadge({
  percent,
  lowerIsBetter,
}: {
  percent: number
  lowerIsBetter: boolean
}) {
  const rounded = Math.round(percent * 10) / 10
  const Icon =
    rounded > 0 ? IconTrendingUp : rounded < 0 ? IconTrendingDown : IconMinus

  const improved = lowerIsBetter ? rounded < 0 : rounded > 0

  return (
    <Badge
      variant={rounded === 0 ? "neutral" : improved ? "success" : "destructive"}
      className="tabular-nums"
    >
      <Icon aria-hidden />
      {rounded > 0 ? "+" : ""}
      {rounded}%
    </Badge>
  )
}

interface MetricCardProps {
  label: string
  /** Numbers are formatted with separators; pass a string for currency. */
  value: number | string
  icon?: React.ReactNode
  hint?: string
  /** Percent change against the previous period. Hidden when not available. */
  trend?: number | null
  /** For counts such as cancellations, where a rise is bad news. */
  lowerIsBetter?: boolean
}

/** One figure. Must be inside a `MetricGrid`, which draws the card around it. */
export function MetricCard({
  label,
  value,
  icon,
  hint,
  trend,
  lowerIsBetter = false,
}: MetricCardProps) {
  const hasTrend = typeof trend === "number" && Number.isFinite(trend)

  return (
    <div className="-mr-px -mb-px flex min-w-0 flex-col gap-1.5 border-r border-b px-4 py-3.5 @max-4xl/main:last:odd:col-span-2 @2xl/main:px-5 @2xl/main:py-4">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {icon ? (
          <span aria-hidden className="shrink-0 [&>svg]:size-4">
            {icon}
          </span>
        ) : null}
        <p>{label}</p>
      </div>
      <p className="text-2xl font-semibold tracking-tight break-words tabular-nums @2xl/main:text-[1.75rem] @2xl/main:leading-9">
        {typeof value === "number" ? value.toLocaleString("en-NG") : value}
      </p>
      {hasTrend || hint ? (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
          {hasTrend ? (
            <TrendBadge percent={trend} lowerIsBetter={lowerIsBetter} />
          ) : null}
          {hint ? <span>{hint}</span> : null}
        </div>
      ) : null}
    </div>
  )
}

/** One card divided into figures. Each figure draws its own right and bottom line. */
export function MetricGrid({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 overflow-hidden rounded-xl border bg-card shadow-xs @4xl/main:grid-cols-4",
        className
      )}
      {...props}
    />
  )
}
