import { Suspense } from "react"
import { Banknote, RadioTower, ShieldCheck } from "lucide-react"

import { LoginForm } from "@/components/authentication/login/login-form"
import { DrivisLogoBadge } from "@/components/brand/drivis-logos"

const FEATURES = [
  { icon: RadioTower, text: "Follow live trips and deliveries" },
  { icon: ShieldCheck, text: "Approve drivers and check their documents" },
  { icon: Banknote, text: "Review payouts, refunds and commissions" },
]

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      {/* Always charcoal, like the sidebar, in the light and the dark theme. */}
      <aside className="hidden flex-col justify-between bg-sidebar p-12 text-sidebar-foreground lg:flex">
        <div className="flex items-center gap-3">
          <DrivisLogoBadge priority className="size-12" />
          <span className="text-lg font-semibold tracking-tight text-sidebar-accent-foreground">
            Drivis
          </span>
        </div>
        <div className="max-w-md">
          <h2 className="text-4xl leading-[1.15] font-semibold tracking-tight text-balance text-sidebar-accent-foreground">
            Every ride and delivery, in one place.
          </h2>
          <ul className="mt-10 space-y-4 text-sm">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <Icon
                  aria-hidden
                  className="size-5 shrink-0 text-sidebar-primary"
                />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-sidebar-muted">
          © {new Date().getFullYear()} Drivis · Authorized personnel only
        </p>
      </aside>

      <main className="flex flex-col items-center justify-center bg-card p-6 md:p-10">
        <div className="w-full max-w-sm">
          <DrivisLogoBadge priority className="mb-8 size-14 lg:hidden" />
          <Suspense>
            <LoginForm />
          </Suspense>
        </div>
      </main>
    </div>
  )
}
