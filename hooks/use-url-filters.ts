"use client"

import { useEffect, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"

/**
 * The URL being loaded, shared by every filter on the page. The current one stays old
 * until the page arrives, so a second change built on it would undo the first.
 */
let loadingQuery: string | null = null

/** Keeps filters in the URL, so a filtered page can be linked to and reloaded. */
export function useUrlFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  useEffect(() => {
    loadingQuery = null
    return () => {
      loadingQuery = null
    }
  }, [searchParams])

  /** Sets each value, or removes it when empty, and returns to the first page. */
  function setFilters(values: Record<string, string>) {
    const params = new URLSearchParams(loadingQuery ?? searchParams.toString())
    for (const [name, value] of Object.entries(values)) {
      if (value) params.set(name, value)
      else params.delete(name)
    }
    params.delete("page")
    loadingQuery = params.toString()
    startTransition(() => router.push(`?${params}`, { scroll: false }))
  }

  return { searchParams, setFilters, isPending }
}
