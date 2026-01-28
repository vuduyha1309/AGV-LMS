"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { AssignmentStatus, SubmissionStatus } from "@prisma/client"

interface AssignmentHeaderProps {
  assignmentName: string
  duration?: number | null
  maxScore?: number | null
  assignmentStatus?: string
  submissionStatus?: SubmissionStatus | null
  courseName?: string | null
  onEdit?: () => void
}

export function AssignmentHeader({
  assignmentName,
  duration,
  maxScore,
  assignmentStatus,
  submissionStatus,
  courseName,
  onEdit,
}: AssignmentHeaderProps) {
  return (
    <div className="flex items-start justify-between">
      <div className="flex-1">
        {courseName && (
          <div className="inline-block px-2 mb-4 bg-blue-50 border border-blue-100 rounded-[12px] text-blue-700 font-semibold text-xs">
            {courseName}
          </div>
        )}
        <h2 className="text-3xl font-black text-foreground">{assignmentName}</h2>

        <div className="flex items-center gap-6 mt-6 flex-wrap">
          {duration && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
              <ASSIGNMENT_PAGE_ICONS.CLOCK className="w-4 h-4" />
              <span>
                Duration: <span className="font-bold text-foreground">{duration} minutes</span>
              </span>
            </div>
          )}
          {maxScore && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
              <ASSIGNMENT_PAGE_ICONS.STAR className="w-4 h-4" />
              <span>
                Max Score: <span className="font-bold text-foreground">{maxScore}</span>
              </span>
            </div>
          )}
          {assignmentStatus && (
            <div
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor:
                  assignmentStatus === AssignmentStatus.PUBLISHED ? "#e0f2fe" : "#fef3c7",
                color: assignmentStatus === AssignmentStatus.PUBLISHED ? "#0369a1" : "#92400e",
              }}
            >
              {assignmentStatus === AssignmentStatus.PUBLISHED ? "Công khai" : "Bản nháp"}
            </div>
          )}
          {submissionStatus && (
            <div className="text-xs py-2">
              <span className="text-muted-foreground">Submission: </span>
              <span className="font-bold text-foreground">{submissionStatus}</span>
            </div>
          )}
        </div>
      </div>
      {onEdit && (
        <button
          onClick={onEdit}
          className="px-3 py-1 bg-gray-100 border border-gray-200 rounded-lg text-sm font-semibold text-foreground hover:bg-gray-100 transition-colors"
        >
          Edit
        </button>
      )}
    </div>
  )
}
