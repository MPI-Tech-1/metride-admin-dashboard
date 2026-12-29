import { cn } from "@/lib/utils"

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1 py-0.5 font-mono break-all">
      {children}
    </code>
  )
}

interface MapsConfigNoticeProps {
  /** What still works without a key. */
  children?: React.ReactNode
  className?: string
}

/** Shown when the Google Maps key or Map ID is not configured. */
export function MapsConfigNotice({
  children,
  className,
}: MapsConfigNoticeProps) {
  return (
    <div
      role="status"
      className={cn("rounded-xl border bg-card px-4 py-3 text-xs", className)}
    >
      <p className="text-sm font-medium text-warning">
        Google Maps is not configured
      </p>
      <p className="mt-1 leading-relaxed text-muted-foreground">
        Set <Code>GOOGLE_MAPS_API_KEY</Code> and <Code>GOOGLE_MAPS_MAP_ID</Code>{" "}
        on the server, or <Code>NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</Code> and{" "}
        <Code>NEXT_PUBLIC_GOOGLE_MAPS_ID</Code> before building. {children}
      </p>
    </div>
  )
}
