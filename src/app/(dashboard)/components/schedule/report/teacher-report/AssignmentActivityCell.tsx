import { TableCell } from "@/components/ui/table"
import { ASSIGNMENT_SCORE_UI, ASSIGNMENT_STATUS_UI } from "@/lib/constants/report.constants"
import { AssignmentActivityCellProps } from "@/lib/types/report.types"
import { cn } from "@/lib/utils"

export const AssignmentActivityCell = ({ submitted, graded }: AssignmentActivityCellProps) => {
  return (
    <TableCell className="align-top py-4">
      <div className="flex flex-col gap-1.5">
        {submitted.map((asg, idx) => {
          const config = ASSIGNMENT_STATUS_UI[asg.status] || ASSIGNMENT_STATUS_UI.SUBMITTED

          return (
            <div
              key={`sub-${idx}`}
              className={cn(
                "inline-flex items-center gap-2 border rounded-md px-2 py-1 max-w-fit transition-colors",
                config.bg,
                config.border
              )}
            >
              <span
                className={cn("text-[10px] font-bold px-1 rounded bg-background/60", config.text)}
              >
                {config.label}
              </span>

              <span className="text-xs text-foreground/80 truncate max-w-[150px]" title={asg.title}>
                {asg.title}
              </span>
            </div>
          )
        })}

        {graded.map((asg, idx) => (
          <div
            key={`grade-${idx}`}
            className={cn(
              "inline-flex items-center gap-2 border rounded-md px-2 py-1 max-w-fit",
              ASSIGNMENT_SCORE_UI.container
            )}
          >
            <span className={cn("text-[10px] font-bold px-1 rounded", ASSIGNMENT_SCORE_UI.badge)}>
              {asg.score}/{asg.maxScore}
            </span>
            <span className="text-xs text-foreground/80 truncate max-w-[150px]" title={asg.title}>
              {asg.title}
            </span>
          </div>
        ))}

        {submitted.length === 0 && graded.length === 0 && (
          <span className="text-[10px] italic text-muted-foreground/50 mt-1">
            Không có hoạt động bài tập
          </span>
        )}
      </div>
    </TableCell>
  )
}
