"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatDateToInputValue } from "@/lib/helpers"

type AssignmentInfoCardProps = Pick<
  AssignmentDetail,
  "assignmentName" | "instructions" | "deadline" | "courseName"
> & {
  onEdit?: () => void
}

export function AssignmentInfoCard({
  assignmentName,
  instructions,
  deadline,
  courseName,
  onEdit,
}: AssignmentInfoCardProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="px-2 bg-blue-50 border border-blue-100 rounded-md inline-block mb-2">
            <p className="text-xs font-semibold text-blue-700">{courseName}</p>
          </div>
          <h2 className="text-3xl font-black text-foreground">{assignmentName}</h2>

          {deadline && (
            <div
              className=" flex items-center gap-2 mt-6 text-sm text-muted-foreground
            py-2"
            >
              <ASSIGNMENT_PAGE_ICONS.CLOCK className="w-4 h-4" />
              <span>
                Deadline:{" "}
                <span className="font-bold text-foreground">
                  {formatDateToInputValue(deadline)}
                </span>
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
