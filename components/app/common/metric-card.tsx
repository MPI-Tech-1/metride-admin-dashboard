import {
  IconMinus,
  IconTrendingDown,
  IconTrendingUp,
} from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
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
    <Card className="gap-2 px-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-muted-foreground">{label}</p>
        {icon ? (
          <span
            aria-hidden
            className="mt-0.5 shrink-0 text-muted-foreground [&>svg]:size-4"
          >
            {icon}
          </span>
        ) : null}
      </div>
      <p className="text-2xl font-semibold tracking-tight break-words tabular-nums">
        {typeof value === "number" ? value.toLocaleString("en-NG") : value}
      </p>
      {hasTrend || hint ? (
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {hasTrend ? (
            <TrendBadge percent={trend} lowerIsBetter={lowerIsBetter} />
          ) : null}
          {hint ? <span>{hint}</span> : null}
        </div>
      ) : null}
    </Card>
  )
}

export function MetricGrid({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 @md/main:grid-cols-2 @4xl/main:grid-cols-4",
        className
      )}
      {...props}
    />
  )
}
