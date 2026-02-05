"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { EmptyState } from "@/components/shared/empty-state"
import {
  ASSIGNMENT_PAGINATION,
  ASSIGNMENT_STATUS,
  ASSIGNMENT_TABLE_ICONS,
  TEACHER_ROUTES,
} from "@/lib/constants"
import { formatAssignmentId } from "@/lib/helpers"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import { usePagination } from "@/lib/hooks/usePagination"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Assignment {
  id: string
  title: string | null
  duration: number | null
  assignmentStatus: string
}

interface AssignmentTableProps {
  assignments: Assignment[]
  loading: boolean
}

const getStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    [ASSIGNMENT_STATUS.DRAFT]: "Bản nháp",
    [ASSIGNMENT_STATUS.PUBLISHED]: "Công khai",
  }
  return statusMap[status] || status
}

const getStatusStyles = (status: string): string => {
  const styleMap: Record<string, string> = {
    [ASSIGNMENT_STATUS.DRAFT]: "bg-yellow-100 text-yellow-700",
    [ASSIGNMENT_STATUS.PUBLISHED]: "bg-primary text-white",
  }
  return styleMap[status] || "bg-gray-100 text-gray-700"
}

export function AssignmentTable({ assignments, loading }: AssignmentTableProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage,
    canGoToNextPage,
  } = usePagination({
    items: assignments,
    itemsPerPage: ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE,
  })

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  if (isLoading) {
    return <EmptyState variant="assignment" title="Đang tải..." size="sm" />
  }

  if (assignments.length === 0) {
    return <EmptyState variant="assignment" title="Không có bài tập nào" />
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div
        className="grid grid-cols-12 px-3 py-4 border-b border-gray-200 bg-white sticky top-0"
        style={{ columnGap: "32px" }}
      >
        <div className="col-span-4 text-sm font-medium text-gray-900 pr-16">Tên bài tập</div>
        <div className="col-span-4 text-sm font-medium text-gray-900 pr-4">Thời Lượng</div>
        <div className="col-span-2 text-sm font-medium text-gray-900 pr-2">Trạng thái</div>
        <div className="col-span-2 text-sm font-medium text-gray-900 text-right">Thao tác</div>
      </div>

      {paginatedItems.map((assignment, index) => (
        <div
          key={assignment.id}
          className="grid grid-cols-12 px-3 py-3 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50 cursor-pointer"
          style={{ columnGap: "32px" }}
          onClick={() => router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignment.id) as Route)}
        >
          <div className="col-span-4 flex items-center gap-3 pr-12">
            <div className="flex-shrink-0 p-2 flex items-center justify-center rounded-[14px] bg-primary/10 transition-all group-hover:bg-primary">
              <ASSIGNMENT_TABLE_ICONS.FILE_TEXT
                className="w-5 h-5 text-primary transition-all group-hover:text-white"
                strokeWidth={1.5}
              />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">
                {assignment.title || "Untitled Assignment"}
              </p>
              <p className="text-xs text-gray-500">ID: {formatAssignmentId(index)}</p>
            </div>
          </div>
          <div className="col-span-4 flex items-center text-xs text-gray-600 pr-2 font-medium">
            {formatDurationToHours(assignment.duration)}
          </div>
          <div className="col-span-2 flex items-center pr-4">
            <span
              className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${getStatusStyles(
                assignment.assignmentStatus
              )}`}
            >
              {getStatusLabel(assignment.assignmentStatus)}
            </span>
          </div>

          <div className="col-span-2 flex justify-end">
            <span className="font-bold text-xs text-primary">XEM</span>
          </div>
        </div>
      ))}

      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          canGoToPreviousPage={canGoToPreviousPage}
          canGoToNextPage={canGoToNextPage}
          onGoToPage={goToPage}
          onPreviousPage={goToPreviousPage}
          onNextPage={goToNextPage}
        />
      )}
    </div>
  )
}
