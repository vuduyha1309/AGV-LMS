"use client"

import { useMemo, useState } from "react"

interface UsePaginationProps<T> {
  items: T[]
  itemsPerPage: number
}

interface UsePaginationReturn<T> {
  currentPage: number
  totalPages: number
  paginatedItems: T[]
  setCurrentPage: (page: number) => void
  goToPage: (page: number) => void
  goToPreviousPage: () => void
  goToNextPage: () => void
  canGoToPreviousPage: boolean
  canGoToNextPage: boolean
}

export function usePagination<T>({
  items,
  itemsPerPage,
}: UsePaginationProps<T>): UsePaginationReturn<T> {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = useMemo(
    () => Math.ceil(items.length / itemsPerPage),
    [items.length, itemsPerPage]
  )

  const paginatedItems = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage
    const endIdx = startIdx + itemsPerPage
    return items.slice(startIdx, endIdx)
  }, [items, currentPage, itemsPerPage])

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
  }
}
