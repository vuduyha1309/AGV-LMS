import { TableCell } from "@/components/ui/table"
import { ASSIGNMENT_STATUS_UI } from "@/lib/constants/report.constants"
import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { AssignmentActivityCellProps } from "@/lib/types/report.types"
import { cn } from "@/lib/utils"
import { Route } from "next"
import Link from "next/link"

export const AssignmentActivityCell = ({ submitted, graded }: AssignmentActivityCellProps) => {
  const allItems = [
    ...submitted.map((i) => ({ ...i, type: "submitted" })),
    ...graded.map((i) => ({ ...i, type: "graded" })),
  ]

  const displayItems = allItems.slice(0, 3)
  const remainingCount = allItems.length - 3

  return (
    <TableCell className="align-middle py-4">
      <div className="flex flex-col items-center justify-center w-full gap-1.5">
        {displayItems.map((asg, idx) => {
          const teacherLink = `/teacher/assignments/${asg.id}` as Route

          if (asg.type === "submitted") {
            const config = ASSIGNMENT_STATUS_UI[asg.status] || ASSIGNMENT_STATUS_UI.SUBMITTED
            return (
              <Link
                key={`sub-${idx}`}
                href={teacherLink}
                className="hover:opacity-80 transition-opacity max-w-full flex justify-center"
              >
                <div
                  className={cn(
                    "inline-flex items-center gap-2 border rounded-md px-2 py-1 transition-colors",
                    config.bg,
                    config.border
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] font-bold px-1 rounded bg-background/60",
                      config.text
                    )}
                  >
                    {config.label}
                  </span>
                  <span
                    className="text-xs text-foreground/80 truncate max-w-[100px]"
                    title={asg.title}
                  >
                    {asg.title}
                  </span>
                </div>
              </Link>
            )
          } else {
            const score = asg.score || 0
            const maxScore = asg.maxScore || 10
            const colors = getScoreColor(score, maxScore)

            return (
              <Link
                key={`grade-${idx}`}
                href={teacherLink}
                className="hover:opacity-80 transition-opacity max-w-full flex justify-center"
              >
                <div
                  className={cn(
                    "inline-flex items-center gap-2 border rounded-md px-2 py-1",
                    colors.backgroundColor,
                    "border-opacity-50"
                  )}
                >
                  <span
                    className={cn(
                      "text-[10px] font-bold px-1 rounded bg-white/60 min-w-[35px] text-center",
                      colors.textColor
                    )}
                  >
                    {score}/{maxScore}
                  </span>
                  <span
                    className="text-xs text-foreground/80 truncate max-w-[100px]"
                    title={asg.title}
                  >
                    {asg.title}
                  </span>
                </div>
              </Link>
            )
          }
        })}

        {remainingCount > 0 && (
          <span className="text-[10px] text-muted-foreground font-medium">
            +{remainingCount} khác
          </span>
        )}

        {allItems.length === 0 && (
          <span className="text-[10px] italic text-muted-foreground/50">--</span>
        )}
      </div>
    </TableCell>
  )
}
