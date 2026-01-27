import { PAGINATION_CONSTANTS } from "@/lib/constants/pagination.constants"
import { UsePaginationProps, UsePaginationReturn } from "@/lib/types/pagination"
import { useMemo, useState } from "react"

export function usePagination<T>({
  items,
  itemsPerPage = PAGINATION_CONSTANTS.DEFAULT_PAGE_SIZE,
  siblingCount = PAGINATION_CONSTANTS.DEFAULT_SIBLING_COUNT,
}: UsePaginationProps<T>): UsePaginationReturn<T> {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = useMemo(
    () => Math.ceil(items.length / itemsPerPage),
    [items.length, itemsPerPage]
  )

  const paginatedItems = useMemo(() => {
    // Reset to last page if current page exceeds total pages after items change
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages)
    }

    const startIdx = (currentPage - 1) * itemsPerPage
    const endIdx = startIdx + itemsPerPage
    return items.slice(startIdx, endIdx)
  }, [items, currentPage, itemsPerPage, totalPages])

  const goToPage = (page: number) => {
    const validPage = Math.max(1, Math.min(page, totalPages))
    setCurrentPage(validPage)
  }

  const goToPreviousPage = () => {
    goToPage(currentPage - 1)
  }

  const goToNextPage = () => {
    goToPage(currentPage + 1)
  }

  const canGoToPreviousPage = currentPage > 1
  const canGoToNextPage = currentPage < totalPages

  // Logic to generate pagination range (e.g., 1 ... 4 5 6 ... 10)
  const paginationRange = useMemo(() => {
    const totalPageNumbers = siblingCount + 5

    if (totalPages <= totalPageNumbers) {
      return Array.from({ length: totalPages }, (_, i) => i + 1)
    }

    const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
    const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

    const shouldShowLeftDots = leftSiblingIndex > 2
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2

    const firstPageIndex = 1
    const lastPageIndex = totalPages

    if (!shouldShowLeftDots && shouldShowRightDots) {
      const leftItemCount = 3 + 2 * siblingCount
      const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
      return [...leftRange, PAGINATION_CONSTANTS.DOTS, totalPages]
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      const rightItemCount = 3 + 2 * siblingCount
      const rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1
      )
      return [firstPageIndex, PAGINATION_CONSTANTS.DOTS, ...rightRange]
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      const middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i
      )
      return [
        firstPageIndex,
        PAGINATION_CONSTANTS.DOTS,
        ...middleRange,
        PAGINATION_CONSTANTS.DOTS,
        lastPageIndex,
      ]
    }

    return []
  }, [totalPages, currentPage, siblingCount])

  return {
    currentPage,
    totalPages,
    paginatedItems,
    setCurrentPage,
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage,
    canGoToNextPage,
    paginationRange,
  }
}
