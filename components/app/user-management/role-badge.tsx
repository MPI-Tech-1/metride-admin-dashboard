import { Badge } from "@/components/ui/badge"
import { ROLE_LABELS, type Role } from "@/lib/permissions"

export function RoleBadge({
  role,
  className,
}: {
  role: Role
  className?: string
}) {
  return (
    <Badge variant="neutral" className={className}>
      {ROLE_LABELS[role]}
    </Badge>
  )
}
