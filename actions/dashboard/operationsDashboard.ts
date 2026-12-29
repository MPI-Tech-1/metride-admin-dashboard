"use server"

import httpClientInstance from "@/actions/http-client"
import type { ActivityType, TrendDays } from "@/lib/dashboard"

export interface DayComparison {
  value: number
  sameTimeYesterday: number
}

/** Only the counts the signed-in role can act on are present. */
export interface NeedsAttention {
  bookingsWithoutDriver?: number
  deliveriesWithoutDriver?: number
  driversAwaitingApproval?: number
  payoutRequests?: number
  refundsDue?: number
}

export interface DashboardSummary {
  generatedAt: string
  needsAttention: NeedsAttention
  today: {
    rides: DayComparison
    deliveries: DayComparison
    /** Kobo */
    moneyCollected: DayComparison
    driversOnline: number
  }
}

export interface TrendDay {
  /** YYYY-MM-DD, a Nigerian day */
  date: string
  rides: number
  deliveries: number
  /** Kobo */
  moneyCollected: number
}

export interface Activity {
  type: ActivityType
  identifier: string
  status: string
  from: string
  to: string
  customerName: string | null
  driverName: string | null
  createdAt: string
}

export async function getDashboardSummary(): Promise<DashboardSummary> {
  const { data } = await httpClientInstance.get<{ results: DashboardSummary }>(
    "/admins/dashboard/summary"
  )
  return data.results
}

export async function getDashboardTrends(days: TrendDays): Promise<TrendDay[]> {
  const { data } = await httpClientInstance.get<{
    results: { days: TrendDay[] }
  }>("/admins/dashboard/trends", { params: { days } })
  return data.results.days
}

export async function getRecentActivity(
  type?: ActivityType
): Promise<Activity[]> {
  const { data } = await httpClientInstance.get<{
    results: { activity: Activity[] }
  }>("/admins/dashboard/activity", { params: { type } })
  return data.results.activity
}
