import type { Metadata } from "next"
import { Geist_Mono, Roboto } from "next/font/google"
import { getServerSession } from "next-auth/next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Providers } from "@/components/providers"
import { Toaster } from "@/components/ui/sonner"
import { authOptions } from "@/lib/auth"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: {
    default: "Drivis Admin",
    template: "%s · Drivis Admin",
  },
  description: "Drivis operations and admin dashboard.",
}

// latin-ext carries the Naira sign (U+20A6), so preload it with latin.
const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  variable: "--font-roboto",
  display: "swap",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Seed the client session with the server one so session-dependent UI (the
  // role-filtered sidebar) renders identically on server and client. Without
  // this, streamed pages hydrate after the client has fetched the session,
  // the trees differ, and Radix's useId values mismatch.
  const session = await getServerSession(authOptions)

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", roboto.variable)}
    >
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Providers session={session}>{children}</Providers>
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
