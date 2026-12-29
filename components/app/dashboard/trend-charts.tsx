"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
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
  rides: { label: "Rides", theme: { light: "#257de0", dark: "#338ced" } },
  deliveries: {
    label: "Deliveries",
    theme: { light: "#f47230", dark: "#e76624" },
  },
} satisfies ChartConfig

const moneyConfig = {
  moneyCollected: {
    label: "Money collected",
    theme: { light: "#257de0", dark: "#338ced" },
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
      <div className="grid grid-cols-1 gap-4 @4xl/main:grid-cols-2">
        <SectionCard
          title="Rides and deliveries per day"
          description={`${total("rides").toLocaleString("en-NG")} rides and ${total("deliveries").toLocaleString("en-NG")} deliveries`}
        >
          <ChartContainer config={countConfig} className="h-64 w-full">
            <LineChart accessibilityLayer data={days} margin={chartMargin}>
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
                <Line
                  key={name}
                  dataKey={name}
                  stroke={`var(--color-${name})`}
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  dot={false}
                  activeDot={{ r: 4, stroke: "var(--card)", strokeWidth: 2 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ChartContainer>
        </SectionCard>

        <SectionCard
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

      <details className="rounded-xl border bg-card">
        <summary className="cursor-pointer rounded-xl px-5 py-3 text-sm font-medium focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
          Show these figures as a table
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
