"use client"

import type { StudentAssignment } from "@/app/(dashboard)/components/assignment/list/StudentAssignmentTable"
import { ASSIGNMENT_TABLE_ICONS } from "@/lib/constants"
import {
  SUBMISSION_STATUS_COLOR,
  SUBMISSION_STATUS_LABEL,
} from "@/lib/constants/submission-status.constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import { SubmissionStatus } from "@prisma/client"

interface Props {
  assignment: StudentAssignment
  onView: (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => void
}

export function StudentAssignmentRow({ assignment, onView }: Props) {
  const getSubmissionStatusLabel = (status: SubmissionStatus | null): string => {
    if (!status) return "Chưa phải làm"
    return SUBMISSION_STATUS_LABEL[status] || status
  }

  const getSubmissionStatusColor = (status: SubmissionStatus | null): string => {
    if (!status) return "bg-gray-100 text-gray-700"
    return SUBMISSION_STATUS_COLOR[status] || "bg-gray-100 text-gray-700"
  }

  return (
    <div
      className="grid grid-cols-12 px-6 py-4 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50"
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
          disabled={assignment.submissionStatus === SubmissionStatus.NOT_ASSIGNED}
          className={`font-bold text-xs transition-colors ${
            assignment.submissionStatus === SubmissionStatus.NOT_ASSIGNED
              ? "text-gray-400 cursor-not-allowed"
              : "hover:text-primary-blue text-primary-blue"
          }`}
          onClick={() => onView(assignment.id, assignment.submissionStatus, assignment.lessonId)}
        >
          Xem chi tiết
        </button>
      </div>
    </div>
  )
}
