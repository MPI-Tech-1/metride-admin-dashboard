"use client"

import { useRouter, useSearchParams } from "next/navigation"

/** Keeps table paging in the URL so the server loads the requested page. */
export function usePageNavigation(currentLimit: number) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function navigate(page: number, limit: number) {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", String(page))
    params.set("limit", String(limit))
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return {
    onPageChange: (page: number) => navigate(page, currentLimit),
    onPageSizeChange: (limit: number) => navigate(1, limit),
  }
}
