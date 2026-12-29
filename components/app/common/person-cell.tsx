import Link from "next/link"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"

function initialsOf(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("")
}

interface PersonCellProps {
  name: string
  /** A second line, such as an email address or phone number. */
  detail?: React.ReactNode
  /** Makes the name a link. */
  href?: string
}

/** A person in a table row: initials, name and one way to reach them. */
export function PersonCell({ name, detail, href }: PersonCellProps) {
  return (
    <div className="flex min-w-40 items-center gap-3">
      <Avatar aria-hidden>
        <AvatarFallback className="text-xs font-medium">
          {initialsOf(name)}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        {href ? (
          <Link
            href={href}
            className="font-medium underline-offset-4 hover:underline"
          >
            {name}
          </Link>
        ) : (
          <p className="font-medium">{name}</p>
        )}
        {detail ? (
          <p className="text-xs text-muted-foreground">{detail}</p>
        ) : null}
      </div>
    </div>
  )
}
