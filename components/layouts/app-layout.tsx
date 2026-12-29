import { Fragment } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { BreadcrumbItem as BreadcrumbItemType } from "@/types/breadcrumb"

interface LayoutProps {
  children: React.ReactNode
  breadcrumbs?: BreadcrumbItemType[]
}

export default function Layout({ children, breadcrumbs }: LayoutProps) {
  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-2 px-4 lg:px-6">
              <SidebarTrigger className="-ml-1 text-muted-foreground" />
              <Separator
                orientation="vertical"
                className="mr-2 h-4 self-center!"
              />
              <Breadcrumb>
                <BreadcrumbList>
                  {breadcrumbs?.map((item, index) => {
                    const isLast = index === breadcrumbs.length - 1
                    return (
                      <Fragment key={`${item.title}-${index}`}>
                        <BreadcrumbItem
                          className={isLast ? undefined : "hidden md:block"}
                        >
                          {isLast || item.href === "#" ? (
                            <BreadcrumbPage
                              className={
                                isLast ? "font-medium" : "text-muted-foreground"
                              }
                            >
                              {item.title}
                            </BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink href={item.href}>
                              {item.title}
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                        {!isLast && (
                          <BreadcrumbSeparator className="hidden md:block" />
                        )}
                      </Fragment>
                    )
                  })}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          </header>
          <div className="flex min-w-0 flex-1 flex-col gap-4 px-4 pt-2 pb-4 lg:px-6">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
