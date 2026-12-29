/** Not a status: paid shuttles with no driver, or whose driver declined. */
export const NEEDS_DRIVER = "needs-driver"

export const bookingFilterOptions = [
  { value: NEEDS_DRIVER, label: "Needs a driver" },
  { value: "created", label: "Created" },
  { value: "assigned-a-driver", label: "Assigned a driver" },
  { value: "accepted", label: "Accepted" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
  { value: "rejected", label: "Declined by driver" },
] as const

export const BOOKING_FILTERS = bookingFilterOptions.map(({ value }) => value)
