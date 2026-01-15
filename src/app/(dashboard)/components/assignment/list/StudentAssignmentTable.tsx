"use client"

import { ASSIGNMENT_TABLE_ICONS } from "@/lib/constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import { SubmissionStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface StudentAssignment {
  id: string
  title: string | null
  duration: number | null
  assignmentStatus: string
  courseName: string
  moduleName: string
  submissionStatus: SubmissionStatus | null
  submittedAt: Date | null
  score: number | null
}

interface StudentAssignmentTableProps {
  assignments: StudentAssignment[]
  loading: boolean
}

const getSubmissionStatusLabel = (status: SubmissionStatus | null): string => {
  if (!status) return "Chưa nộp"

  const statusMap: Record<string, string> = {
    NOT_ASSIGNED: "Chưa phải làm",
    NOT_SUBMITTED: "Chưa nộp",
    SUBMITTED: "Đã nộp",
    GRADED: "Đã chấm điểm",
    LATE: "Nộp trễ",
  }
  return statusMap[status] || status
}

const getSubmissionStatusColor = (status: SubmissionStatus | null): string => {
  if (!status) return "bg-gray-100 text-gray-700"

  const colorMap: Record<string, string> = {
    NOT_ASSIGNED: "bg-gray-100 text-gray-700",
    NOT_SUBMITTED: "bg-yellow-100 text-yellow-700",
    SUBMITTED: "bg-blue-100 text-blue-700",
    GRADED: "bg-green-100 text-green-700",
    LATE: "bg-red-100 text-red-700",
  }
  return colorMap[status] || "bg-gray-100 text-gray-700"
}

export function StudentAssignmentTable({ assignments, loading }: StudentAssignmentTableProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  if (isLoading) {
    return <p className="p-4 text-center text-gray-500">Đang tải...</p>
  }

  if (assignments.length === 0) {
    return <p className="p-4 text-center text-gray-500">Bạn chưa có bài tập nào</p>
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div
        className="grid grid-cols-12 px-3 py-4 border-b border-gray-200 bg-white sticky top-0"
        style={{ columnGap: "16px" }}
      >
        <div className="col-span-3 text-sm font-medium text-gray-900">Tên bài tập</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Khóa học</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Thời lượng</div>
        <div className="col-span-3 text-sm font-medium text-gray-900">Trạng thái</div>
        <div className="col-span-2 text-sm font-medium text-gray-900 text-right">Thao tác</div>
      </div>

      {assignments.map((assignment) => {
        return (
          <div
            key={assignment.id}
            className="grid grid-cols-12 px-3 py-3 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50"
            style={{ columnGap: "16px" }}
          >
            <div className="col-span-3 flex items-center gap-3">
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
                <p className="text-xs text-gray-500">{assignment.moduleName}</p>
              </div>
            </div>

            <div className="col-span-2 flex items-center text-xs text-gray-600 font-medium truncate">
              {assignment.courseName}
            </div>

            <div className="col-span-2 flex items-center text-xs text-gray-600 font-medium">
              {formatDurationToHours(assignment.duration)}
            </div>

            <div className="col-span-3 flex items-center">
              <span
                className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${getSubmissionStatusColor(
                  assignment.submissionStatus
                )}`}
              >
                {getSubmissionStatusLabel(assignment.submissionStatus)}
              </span>
            </div>

            <div className="col-span-2 flex justify-end">
              <button
                className="font-bold text-xs transition-colors hover:text-primary-blue text-primary-blue"
                // @ts-expect-error - Dynamic route
                onClick={() => router.push(`/student/assignments/${assignment.id}`)}
              >
                XEM
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
