import { Suspense } from "react"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

import { LoginForm } from "@/components/authentication/login/login-form"
import { DrivisLogoSquare } from "@/components/brand/drivis-logos"

export default function LoginPage() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 font-semibold tracking-tight"
          >
            <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-background ring-1 ring-border">
              <DrivisLogoSquare fill priority />
            </span>
            <span className="text-lg">Drivis Admin</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <Suspense>
              <LoginForm />
            </Suspense>
          </div>
        </div>
        <p className="text-center text-xs text-muted-foreground md:text-left">
          © {new Date().getFullYear()} Drivis · Authorized personnel only
        </p>
      </div>
      <div className="hidden border-l bg-card p-10 lg:flex lg:items-center lg:justify-center">
        <div className="max-w-md space-y-5">
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            Run your transport platform from one dashboard
          </h2>
          <p className="text-sm text-muted-foreground">
            Monitor bookings in real time, manage drivers, and process payouts
            with secure admin access.
          </p>
          <ul className="space-y-3 pt-2 text-sm">
            {[
              "Live trip tracking across every city",
              "Driver approvals, commissions and payouts",
              "Customer support with full booking history",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <CheckCircle2 className="size-4 shrink-0 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
