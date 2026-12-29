import { Suspense } from "react"
import { unstable_rethrow } from "next/navigation"

import { Skeleton } from "@/components/ui/skeleton"

interface DashboardSectionProps<T> {
  title: string
  description?: string
  /** Filters, shown beside the title. */
  actions?: React.ReactNode
  data: Promise<T>
  /** Reserves the space while the section loads. */
  skeletonClassName: string
  children: (data: T) => React.ReactNode
}

/** Each section loads by itself, so one that fails leaves the others on screen. */
export function DashboardSection<T>({
  title,
  description,
  actions,
  data,
  skeletonClassName,
  children,
}: DashboardSectionProps<T>) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex min-h-8 flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold">{title}</h2>
          {description ? (
            <p className="text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions}
      </div>
      <Suspense fallback={<Skeleton className={skeletonClassName} />}>
        <SectionContent title={title} data={data} render={children} />
      </Suspense>
    </section>
  )
}

async function SectionContent<T>({
  title,
  data,
  render,
}: {
  title: string
  data: Promise<T>
  render: (data: T) => React.ReactNode
}) {
  let loaded: T
  try {
    loaded = await data
  } catch (error) {
    unstable_rethrow(error)
    console.error(`Dashboard section "${title}" failed`, error)
    return (
      <div
        role="status"
        className="rounded-xl border border-dashed bg-card px-4 py-8 text-center"
      >
        <p className="text-sm font-medium">{title} could not be loaded</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Refresh the page to try again.
        </p>
      </div>
    )
  }
  return render(loaded)
}
