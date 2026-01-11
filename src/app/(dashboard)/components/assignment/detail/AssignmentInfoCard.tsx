"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"

type AssignmentInfoCardProps = Pick<
  AssignmentDetail,
  "assignmentName" | "instructions" | "duration"
> & {
  onEdit?: () => void
}

export function AssignmentInfoCard({
  assignmentName,
  instructions,
  duration,
  onEdit,
}: AssignmentInfoCardProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-black text-foreground">{assignmentName}</h2>

          {duration !== null && (
            <div
              className=" flex items-center gap-2 mt-6 text-sm text-muted-foreground
            py-2"
            >
              <ASSIGNMENT_PAGE_ICONS.CLOCK className="w-4 h-4" />
              <span>
                Thời lượng:{" "}
                <span className="font-bold text-foreground">{formatDurationToHours(duration)}</span>
              </span>
            </div>
          )}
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
