"use client"

import { IconChevronDown, IconTable } from "@tabler/icons-react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts"

import type { TrendDay } from "@/actions/dashboard/operationsDashboard"
import { SectionCard } from "@/components/app/common/section-card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatNaira } from "@/lib/format-currency"

/** Checked for colour blindness against the light and the dark card. */
const countConfig = {
  rides: { label: "Rides", theme: { light: "#b8860b", dark: "#c4922a" } },
  deliveries: {
    label: "Deliveries",
    theme: { light: "#3b6ea8", dark: "#4a8ac8" },
  },
} satisfies ChartConfig

const moneyConfig = {
  moneyCollected: {
    label: "Money collected",
    // Neither rides nor deliveries, so it borrows neither of their colours.
    theme: { light: "#57524b", dark: "#a8a196" },
  },
} satisfies ChartConfig

const compactNaira = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  notation: "compact",
  maximumFractionDigits: 1,
})

// The dates are whole days, so they are read and written in UTC to stay put.
const shortDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  day: "numeric",
  month: "short",
})
const fullDate = new Intl.DateTimeFormat("en-GB", {
  timeZone: "UTC",
  weekday: "short",
  day: "numeric",
  month: "short",
})
const formatShortDate = (date: string) => shortDate.format(new Date(date))
const formatFullDate = (date: unknown) =>
  fullDate.format(new Date(String(date)))

const xAxisProps = {
  dataKey: "date",
  tickFormatter: formatShortDate,
  tickLine: false,
  axisLine: false,
  tickMargin: 8,
  minTickGap: 32,
} as const
const yAxisProps = { tickLine: false, axisLine: false, tickMargin: 8 } as const
const chartMargin = { top: 8, right: 12, bottom: 0, left: 0 }

export function TrendCharts({ days }: { days: TrendDay[] }) {
  const total = (name: "rides" | "deliveries" | "moneyCollected") =>
    days.reduce((sum, day) => sum + day[name], 0)

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 @4xl/main:grid-cols-5">
        <SectionCard
          className="@4xl/main:col-span-3"
          title="Rides and deliveries per day"
          description={`${total("rides").toLocaleString("en-NG")} rides and ${total("deliveries").toLocaleString("en-NG")} deliveries`}
        >
          <ChartContainer config={countConfig} className="h-64 w-full">
            <AreaChart accessibilityLayer data={days} margin={chartMargin}>
              <CartesianGrid vertical={false} />
              <XAxis {...xAxisProps} />
              <YAxis {...yAxisProps} width={36} allowDecimals={false} />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    indicator="line"
                    labelFormatter={formatFullDate}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} itemSorter={null} />
              {(["rides", "deliveries"] as const).map((name) => (
                <Area
                  key={name}
                  dataKey={name}
                  stroke={`var(--color-${name})`}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill={`var(--color-${name})`}
                  fillOpacity={0.08}
                  dot={false}
                  activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              ))}
            </AreaChart>
          </ChartContainer>
        </SectionCard>

        <SectionCard
          className="@4xl/main:col-span-2"
          title="Money collected per day"
          description={`${formatNaira(total("moneyCollected"))} in payments less refunds, not profit`}
        >
          <ChartContainer config={moneyConfig} className="h-64 w-full">
            <BarChart accessibilityLayer data={days} margin={chartMargin}>
              <CartesianGrid vertical={false} />
              <XAxis {...xAxisProps} />
              <YAxis
                {...yAxisProps}
                width={56}
                tickFormatter={(kobo: number) =>
                  compactNaira.format(kobo / 100)
                }
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelFormatter={formatFullDate}
                    formatter={(value) => (
                      <span className="font-medium tabular-nums">
                        {formatNaira(Number(value))}
                      </span>
                    )}
                  />
                }
              />
              <Bar
                dataKey="moneyCollected"
                fill="var(--color-moneyCollected)"
                maxBarSize={24}
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
            </BarChart>
          </ChartContainer>
        </SectionCard>
      </div>

      <details className="group rounded-xl border bg-card shadow-xs">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
          <IconTable aria-hidden className="size-4 text-muted-foreground" />
          Show these figures as a table
          <IconChevronDown
            aria-hidden
            className="ml-auto size-4 text-muted-foreground transition-transform group-open:rotate-180"
          />
        </summary>
        <div className="max-h-96 overflow-y-auto border-t">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead className="text-right">Rides</TableHead>
                <TableHead className="text-right">Deliveries</TableHead>
                <TableHead className="text-right">Money collected</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...days].reverse().map((day) => (
                <TableRow key={day.date}>
                  <TableCell>{formatFullDate(day.date)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {day.rides}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {day.deliveries}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatNaira(day.moneyCollected)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </details>
    </div>
  )
}
