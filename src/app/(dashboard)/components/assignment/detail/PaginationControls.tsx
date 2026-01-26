"use client"

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  canGoToPreviousPage: boolean
  canGoToNextPage: boolean
  onGoToPage: (page: number) => void
  onPreviousPage: () => void
  onNextPage: () => void
}

export function PaginationControls({
  currentPage,
  totalPages,
  canGoToPreviousPage,
  canGoToNextPage,
  onGoToPage,
  onPreviousPage,
  onNextPage,
}: PaginationControlsProps) {
  if (totalPages <= 1) {
    return null
  }

  return (
    <>
      <div className="flex items-center justify-center gap-2 mt-6 pt-4 border-t border-gray-200">
        <button
          onClick={onPreviousPage}
          disabled={!canGoToPreviousPage}
          className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Trước
        </button>

        <div className="flex items-center gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onGoToPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                currentPage === page
                  ? "bg-primary-blue text-white"
                  : "border border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          onClick={onNextPage}
          disabled={!canGoToNextPage}
          className="px-3 py-2 rounded-lg border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Sau
        </button>
      </div>

      <div className="text-center text-sm text-gray-600 mt-2">
        Trang {currentPage} / {totalPages}
      </div>
    </>
  )
}
