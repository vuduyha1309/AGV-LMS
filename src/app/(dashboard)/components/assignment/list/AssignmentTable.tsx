"use client"

import { ASSIGNMENT_STATUS, ASSIGNMENT_TABLE_ICONS, TEACHER_ROUTES } from "@/lib/constants"
import { formatAssignmentId } from "@/lib/helpers"
import { formatDurationToHours } from "@/lib/helpers/format-times"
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

export function AssignmentTable({ assignments, loading }: AssignmentTableProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  if (isLoading) {
    return <p className="p-4 text-center text-gray-500">Đang tải...</p>
  }

  if (assignments.length === 0) {
    return <p className="p-4 text-center text-gray-500">Không có bài tập nào</p>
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

      {assignments.map((assignment, index) => (
        <div
          key={assignment.id}
          className="grid grid-cols-12 px-3 py-3 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50"
          style={{ columnGap: "32px" }}
        >
          <div className="col-span-4 flex items-center gap-3 pr-12">
            <div className="flex-shrink-0 p-2 flex items-center justify-center rounded-[14px] bg-blue-100 transition-all group-hover:bg-primary-blue">
              <ASSIGNMENT_TABLE_ICONS.FILE_TEXT
                className="w-5 h-5 text-primary-blue transition-all group-hover:text-white"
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
            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-700 text-[11px] font-semibold rounded-full">
              {getStatusLabel(assignment.assignmentStatus)}
            </span>
          </div>

          <div className="col-span-2 flex justify-end">
            <button
              className="font-bold text-xs transition-colors hover:text-primary"
              onClick={() => router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignment.id) as Route)}
            >
              XEM
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
