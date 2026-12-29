const DEFAULT_LIMIT = 50
/** The API rejects larger pages. */
const MAX_LIMIT = 100

export interface PaginationSearchParams {
  page?: string
  limit?: string
}

function toPositiveInt(value: string | undefined, fallback: number): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback
}

/** Reads `?page` and `?limit`, ignoring values the API would reject. */
export function parsePagination({ page, limit }: PaginationSearchParams) {
  return {
    page: toPositiveInt(page, 1),
    limit: Math.min(toPositiveInt(limit, DEFAULT_LIMIT), MAX_LIMIT),
  }
}
