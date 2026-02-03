"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ARRAY_LENGTH, ASSIGNMENT_STATUS_LABELS, GRADEBOOK_LABELS } from "@/lib/constants"
import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { GradebookAssignmentResult } from "@/lib/types/course.types"
import { cn } from "@/lib/utils"

interface GradebookRowProps {
  assignment: GradebookAssignmentResult
  onViewDetail?: (lessonId: string) => void
}

export function GradebookRow({ assignment, onViewDetail }: GradebookRowProps) {
  const avgScoreFormatted =
    assignment.avgScore !== null ? `${assignment.avgScore.toFixed(0)}%` : "0%"

  const scoreColor = getScoreColor(
    assignment.avgScore ?? ARRAY_LENGTH.EMPTY,
    ARRAY_LENGTH.COMPLETED
  )
  const avgScoreColor = `${scoreColor.textColor} ${scoreColor.backgroundColor}`

  const statusLabel = ASSIGNMENT_STATUS_LABELS[assignment.assignmentStatus]

  return (
    <tr className="hover:bg-muted/50 border-b transition-colors group">
      {/* Assignment Title */}
      <td className="p-3 align-middle whitespace-nowrap">
        <p className="font-bold text-sm text-foreground">{assignment.assignmentTitle}</p>
      </td>

      {/* Due Date */}
      <td className="p-3 align-middle whitespace-nowrap text-sm text-muted-foreground">
        {assignment.duration ? `${assignment.duration} phút` : "--"}
      </td>

      {/* Submissions */}
      <td className="p-3 align-middle whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">{assignment.submittedCount}</span>
          <span className="text-xs text-muted-foreground">/ {assignment.totalStudents}</span>
        </div>
      </td>

      {/* Pending Reviews */}
      <td className="p-3 align-middle whitespace-nowrap">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">{assignment.pendingCount}</span>
        </div>
      </td>

      {/* Average Score */}
      <td className="p-3 align-middle whitespace-nowrap">
        <Badge variant="outline" className={cn("text-xs font-medium", avgScoreColor)}>
          {avgScoreFormatted}
        </Badge>
      </td>

      {/* Status */}
      <td className="p-3 align-middle whitespace-nowrap">
        <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-wider">
          {statusLabel}
        </Badge>
      </td>

      {/* Actions */}
      <td className="p-3 align-middle whitespace-nowrap text-right">
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs font-bold"
          onClick={() => onViewDetail?.(assignment.assignmentId)}
        >
          {GRADEBOOK_LABELS.VIEW_DETAIL_BTN}
        </Button>
      </td>
    </tr>
  )
}
