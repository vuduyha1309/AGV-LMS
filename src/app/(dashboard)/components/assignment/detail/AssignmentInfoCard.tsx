"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { SubmissionStatus } from "@prisma/client"

type AssignmentInfoCardProps = Pick<
  AssignmentDetail,
  "assignmentName" | "instructions" | "duration"
> & {
  onEdit?: () => void
  courseName?: string | null
  submissionStatus?: SubmissionStatus | null
}

export function AssignmentInfoCard({
  assignmentName,
  instructions,
  duration,
  onEdit,
  courseName,
  submissionStatus,
}: AssignmentInfoCardProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          {courseName && (
            <div className="inline-block px-2 mb-4 bg-blue-50 border border-blue-100 rounded-[12px] text-blue-700 font-semibold text-xs">
              {courseName}
            </div>
          )}
          <h2 className="text-3xl font-black text-foreground">{assignmentName}</h2>

          <div className="flex items-center gap-4 mt-6">
            {duration && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground py-2">
                <ASSIGNMENT_PAGE_ICONS.CLOCK className="w-4 h-4" />
                <span>
                  Duration: <span className="font-bold text-foreground">{duration} minutes</span>
                </span>
              </div>
            )}
            {submissionStatus && (
              <div className="text-xs py-2">
                <span className="text-muted-foreground">Status: </span>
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

      {instructions && (
        <div className="space-y-2 pt-10 border-t border-border">
          <div className="py-2">
            <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider">
              Instructions
            </h3>
          </div>
          <p className="text-sm text-foreground leading-relaxed">{instructions}</p>
        </div>
      )}
    </div>
  )
}
