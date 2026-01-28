"use client"

import { SEARCH_FILTER_ICONS } from "@/lib/constants"
import { useState } from "react"

interface SearchFilterBarProps {
  onSearch?: (query: string) => void
  onFilter?: () => void
  placeholder?: string
  filterLabel?: string
}

export function SearchFilterBar({
  onSearch,
  onFilter,
  placeholder = "Tìm kiếm bài tập...",
  filterLabel = "Lọc",
}: SearchFilterBarProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    onSearch?.(value)
  }

  return (
    <div className="flex items-center gap-3 w-fit">
      <div className="relative">
        <SEARCH_FILTER_ICONS.SEARCH className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-96 rounded-full bg-search-bg border border-search-border text-search-text placeholder:text-gray-500 px-12 py-2 text-sm outline-none transition-all focus:ring-2 focus:ring-offset-0"
        />
      </div>

      <button
        onClick={onFilter}
        className="flex items-center justify-center gap-1 rounded-full bg-search-bg border-2 border-primary-blue text-search-text px-3 py-2 text-sm font-medium cursor-pointer transition-all hover:opacity-80 active:scale-95 whitespace-nowrap"
      >
        <SEARCH_FILTER_ICONS.FILTER className="h-4 w-4" />
        {filterLabel}
      </button>
    </div>
  )
}
