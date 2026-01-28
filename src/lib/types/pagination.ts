export interface PaginationState {
  currentPage: number
  totalPages: number
}

export interface PaginationActions {
  setCurrentPage: (page: number) => void
  goToPage: (page: number) => void
  goToPreviousPage: () => void
  goToNextPage: () => void
}

export interface PaginationComputed {
  canGoToPreviousPage: boolean
  canGoToNextPage: boolean
  paginationRange: (number | string)[]
}

export interface UsePaginationProps<T> {
  items: T[]
  itemsPerPage: number
  siblingCount?: number
}

export interface UsePaginationReturn<T>
  extends PaginationState,
    PaginationActions,
    PaginationComputed {
  paginatedItems: T[]
}

export interface PaginationProps extends PaginationState {
  onPageChange: (page: number) => void
  className?: string
  siblingCount?: number // Optional: số lượng trang hiển thị xung quanh trang hiện tại
}
