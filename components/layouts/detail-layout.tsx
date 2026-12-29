import Link from "next/link"
import { IconMail, IconPhone } from "@tabler/icons-react"

import { PageShell } from "@/components/app/common/page-shell"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import getInitials from "@/lib/get-initials"
import { cn } from "@/lib/utils"

interface DetailLayoutProps {
  person: {
    firstName: string
    lastName: string
    email: string
    mobileNumber: string
    photoUrl?: string | null
  }
  /** Shown beside the name, such as an approval status. */
  badge?: React.ReactNode
  actions?: React.ReactNode
  tabs: { href: string; title: string; isActive: boolean }[]
  children: React.ReactNode
}

/** Frame shared by the driver and customer detail pages. */
export function DetailLayout({
  person,
  badge,
  actions,
  tabs,
  children,
}: DetailLayoutProps) {
  return (
    <PageShell>
      <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 items-center gap-4">
          <Avatar className="size-16 shrink-0">
            {person.photoUrl ? <AvatarImage src={person.photoUrl} /> : null}
            <AvatarFallback className="text-lg font-semibold">
              {getInitials(person.firstName, person.lastName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h1 className="text-2xl font-semibold tracking-tight">
                {person.firstName} {person.lastName}
              </h1>
              {badge}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <span className="flex min-w-0 items-center gap-1.5">
                <IconMail size={16} className="shrink-0" aria-hidden />
                <span className="break-all">{person.email}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <IconPhone size={16} className="shrink-0" aria-hidden />
                {person.mobileNumber}
              </span>
            </div>
          </div>
        </div>
        {actions ? <div className="lg:shrink-0">{actions}</div> : null}
      </header>

      <nav
        aria-label="Sections"
        className="flex gap-6 overflow-x-auto border-b border-border"
      >
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={tab.isActive ? "page" : undefined}
            className={cn(
              "border-b-2 pb-2.5 text-sm transition-colors",
              tab.isActive
                ? "border-brand-gold font-medium text-foreground"
                : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {tab.title}
          </Link>
        ))}
      </nav>

      <div className="min-w-0">{children}</div>
    </PageShell>
  )
}
