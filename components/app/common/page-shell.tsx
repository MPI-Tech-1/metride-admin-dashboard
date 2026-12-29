import { cn } from "@/lib/utils"

/**
 * Width and vertical rhythm for a page. Side padding belongs to `AppLayout`,
 * so children must not add their own or their edges will not line up.
 */
export function PageShell({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div className="@container/main mx-auto w-full max-w-[1440px] min-w-0">
      <div
        className={cn("flex flex-col gap-6 pt-4 pb-6 md:pt-6", className)}
        {...props}
      />
    </div>
  )
}
