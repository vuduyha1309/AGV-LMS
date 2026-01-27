import { Button } from "@/components/ui/button"
import { PAGINATION_CONSTANTS } from "@/lib/constants/pagination.constants"
import { PaginationProps } from "@/lib/types/pagination"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react"

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
  siblingCount = PAGINATION_CONSTANTS.DEFAULT_SIBLING_COUNT,
}: PaginationProps) {
  if (totalPages <= 1) return null
  const generatePaginationRange = () => {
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
  }

  const paginationRange = generatePaginationRange()

  return (
    <div className={cn("flex items-center justify-center gap-2 mt-6 pt-4 border-t", className)}>
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="gap-1 px-3"
      >
        <ChevronLeft className="h-4 w-4" />
        <span>{PAGINATION_CONSTANTS.PREVIOUS_LABEL}</span>
      </Button>

      <div className="flex items-center gap-1">
        {paginationRange.map((pageNumber, index) => {
          if (pageNumber === PAGINATION_CONSTANTS.DOTS) {
            return (
              <div key={`dots-${index}`} className="flex h-9 w-9 items-center justify-center">
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </div>
            )
          }

          return (
            <Button
              key={pageNumber}
              variant={currentPage === pageNumber ? "default" : "outline"}
              size="icon"
              onClick={() => onPageChange(Number(pageNumber))}
              className={cn(
                "h-9 w-9",
                currentPage === pageNumber && "bg-primary-blue hover:bg-primary-blue/90"
              )}
            >
              {pageNumber}
            </Button>
          )
        })}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="gap-1 px-3"
      >
        <span>{PAGINATION_CONSTANTS.NEXT_LABEL}</span>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
