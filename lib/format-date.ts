/** Dates follow Nigerian time wherever the server or the browser is. */
const BUSINESS_TIMEZONE = "Africa/Lagos"

const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: BUSINESS_TIMEZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

const hourFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: BUSINESS_TIMEZONE,
  hour: "2-digit",
  hourCycle: "h23",
})

export function formatDateTime(value: string | Date): string {
  return dateTimeFormatter.format(new Date(value))
}

export function businessHour(date = new Date()): number {
  return Number(hourFormatter.format(date))
}
