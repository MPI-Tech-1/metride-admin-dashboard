/** Statuses shared by driver applications and payout requests. */
export const APPROVAL_STATUSES = ["pending", "approved", "rejected"] as const

export const approvalStatusOptions = [
  { value: "pending", label: "Pending" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
] as const
