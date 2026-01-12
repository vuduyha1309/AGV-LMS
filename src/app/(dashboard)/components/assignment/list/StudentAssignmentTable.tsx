"use client"

import { ASSIGNMENT_TABLE_ICONS } from "@/lib/constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import Link from "next/link"
import type { CSSProperties } from "react"

interface StudentAssignment {
  id: string
  title: string
  duration: number | null
  assignmentStatus: string
  moduleTitle: string
  courseTitle: string
  submission?: {
    id: string
    status: string
    score: number | null
    submittedAt: Date
  }
}

interface StudentAssignmentTableProps {
  assignments: StudentAssignment[]
  loading: boolean
}

const getSubmissionStatusLabel = (status: string): string => {
  const statusMap: Record<string, string> = {
    PENDING: "Chưa nộp",
    SUBMITTED: "Đã nộp",
    GRADED: "Đã chấm",
    LATE: "Nộp trễ",
  }
  return statusMap[status] || status
}

const getSubmissionStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    PENDING: "bg-yellow-100 text-yellow-700",
    SUBMITTED: "bg-blue-100 text-blue-700",
    GRADED: "bg-green-100 text-green-700",
    LATE: "bg-red-100 text-red-700",
  }
  return colorMap[status] || "bg-gray-100 text-gray-700"
}

export function StudentAssignmentTable({ assignments, loading }: StudentAssignmentTableProps) {
  if (loading) {
    return <p className="p-4 text-center text-gray-500">Đang tải...</p>
  }

  if (assignments.length === 0) {
    return <p className="p-4 text-center text-gray-500">Không có bài tập nào</p>
  }

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div
        className="grid grid-cols-12 px-3 py-4 border-b border-gray-200 bg-white sticky top-0"
        style={{ columnGap: "32px" } as CSSProperties}
      >
        <div className="col-span-3 text-sm font-medium text-gray-900">Tên bài tập</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Khóa học</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Thời lượng</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Trạng thái</div>
        <div className="col-span-3 text-sm font-medium text-gray-900 text-right">Điểm</div>
      </div>

      {assignments.map((assignment) => (
        <Link
          key={assignment.id}
          href={("/student/assignments/" + assignment.id) as never}
          className="grid grid-cols-12 px-3 py-3 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50"
          style={{ columnGap: "32px" } as CSSProperties}
        >
          <div className="col-span-3 flex items-center gap-3">
            <div className="flex-shrink-0 p-2 flex items-center justify-center rounded-[14px] bg-blue-100 transition-all group-hover:bg-primary-blue">
              <ASSIGNMENT_TABLE_ICONS.FILE_TEXT
                className="w-5 h-5 text-primary-blue transition-all group-hover:text-white"
                strokeWidth={1.5}
              />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">{assignment.title}</p>
              <p className="text-xs text-gray-500">{assignment.moduleTitle}</p>
            </div>
          </div>

          <div className="col-span-2 text-xs text-gray-600 font-medium truncate">
            {assignment.courseTitle}
          </div>

          <div className="col-span-2 text-xs text-gray-600 font-medium">
            {formatDurationToHours(assignment.duration)}
          </div>

          <div className="col-span-2">
            {assignment.submission ? (
              <span
                className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${getSubmissionStatusColor(
                  assignment.submission.status
                )}`}
              >
                {getSubmissionStatusLabel(assignment.submission.status)}
              </span>
            ) : (
              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-700 text-[11px] font-semibold rounded-full">
                Chưa nộp
              </span>
            )}
          </div>

          <div className="col-span-3 text-right">
            {assignment.submission && assignment.submission.score !== null ? (
              <p className="font-bold text-gray-900">
                {assignment.submission.score.toFixed(1)}/100
              </p>
            ) : (
              <p className="text-gray-400 text-sm">--</p>
            )}
          </div>
        </Link>
      ))}
    </div>
  )
}
