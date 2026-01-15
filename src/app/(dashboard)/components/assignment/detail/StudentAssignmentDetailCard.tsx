"use client"

import {
  SUBMISSION_STATUS_COLOR,
  SUBMISSION_STATUS_LABEL,
} from "@/lib/constants/submission-status.constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import { AssignmentStatus, SubmissionStatus } from "@prisma/client"

interface StudentAssignmentDetailCardProps {
  assignmentName: string | null
  courseName: string
  moduleName: string
  instructions: string | null
  duration: number | null
  assignmentStatus: AssignmentStatus
  submissionStatus?: string | null
}

export function StudentAssignmentDetailCard({
  assignmentName,
  courseName,
  moduleName,
  instructions,
  duration,
  assignmentStatus,
  submissionStatus,
}: StudentAssignmentDetailCardProps) {
  const getStatusLabel = (status: AssignmentStatus): string => {
    const statusMap: Record<AssignmentStatus, string> = {
      INITIAL: "Chưa công khai",
      DRAFT: "Bản nháp",
      PUBLISHED: "Công khai",
    }
    return statusMap[status]
  }

  const getStatusColor = (status: AssignmentStatus): string => {
    const colorMap: Record<AssignmentStatus, string> = {
      INITIAL: "bg-gray-100 text-gray-700",
      DRAFT: "bg-yellow-100 text-yellow-700",
      PUBLISHED: "bg-green-100 text-green-700",
    }
    return colorMap[status]
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">{assignmentName || "Untitled"}</h1>
        <p className="text-gray-600">
          {courseName} • {moduleName}
        </p>
      </div>

      <div className="flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Thời lượng:</span>
          <span className="text-sm text-gray-900">{formatDurationToHours(duration)}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Trạng thái bài:</span>
          <span
            className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${getStatusColor(
              assignmentStatus
            )}`}
          >
            {getStatusLabel(assignmentStatus)}
          </span>
        </div>

        {submissionStatus && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Tiến độ:</span>
            <span
              className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${
                SUBMISSION_STATUS_COLOR[submissionStatus as SubmissionStatus] ||
                "bg-gray-100 text-gray-700"
              }`}
            >
              {SUBMISSION_STATUS_LABEL[submissionStatus as SubmissionStatus] || submissionStatus}
            </span>
          </div>
        )}
      </div>

      {/* Instructions */}
      {instructions && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-gray-900">Hướng dẫn</h2>
          <div className="text-gray-700 whitespace-pre-wrap bg-gray-50 p-4 rounded-lg border border-gray-200">
            {instructions}
          </div>
        </div>
      )}
    </div>
  )
}
