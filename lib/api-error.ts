import axios from "axios"
import { unstable_rethrow } from "next/navigation"

/**
 * Text to show for a failed API call. A rejected field explains itself better than
 * the general message, so it comes first. Lets the redirect to login through.
 */
export function apiErrorMessage(error: unknown, fallback: string): string {
  unstable_rethrow(error)
  if (!axios.isAxiosError(error)) return fallback
  const body = error.response?.data
  const fieldMessage = Array.isArray(body?.results)
    ? body.results[0]?.message
    : undefined
  return fieldMessage ?? body?.message ?? fallback
}
