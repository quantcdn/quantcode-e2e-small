import type { PaginatedResponse } from "../types"

/**
 * Paginate an array of items.
 *
 * @param items  Full array of items
 * @param page   1-indexed page number
 * @param size   Number of items per page
 *
 * Returns an empty page when page or size is not a positive integer.
 */
export function paginate<T>(items: T[], page: number, size: number): PaginatedResponse<T> {
  const total = items.length
  if (!Number.isInteger(page) || !Number.isInteger(size) || page < 1 || size < 1) {
    return { data: [], page, pageSize: size, total, totalPages: 0 }
  }
  const start = (page - 1) * size
  return {
    data: items.slice(start, start + size),
    page,
    pageSize: size,
    total,
    totalPages: Math.ceil(total / size),
  }
}
