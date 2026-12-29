export const TREND_DAYS = ["7", "30", "90"] as const
export type TrendDays = (typeof TREND_DAYS)[number]
export const DEFAULT_TREND_DAYS: TrendDays = "30"

export const ACTIVITY_TYPES = ["ride", "delivery"] as const
export type ActivityType = (typeof ACTIVITY_TYPES)[number]
