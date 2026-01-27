import { TableCell } from "@/components/ui/table"
import { AssignmentActivityCellProps } from "@/lib/types/report.types"

export const AssignmentActivityCell = ({ submitted, graded }: AssignmentActivityCellProps) => {
  return (
    <TableCell className="align-top py-4">
      <div className="flex flex-col gap-1.5">
        {submitted.map((asg, idx) => (
          <div
            key={`sub-${idx}`}
            className="inline-flex items-center gap-2 bg-info/10 border border-info/20 rounded-md px-2 py-1 max-w-fit"
          >
            <span className="text-[10px] font-bold text-info bg-info/20 px-1 rounded">Nộp</span>
            <span className="text-xs text-foreground/80 truncate max-w-[150px]" title={asg.title}>
              {asg.title}
            </span>
          </div>
        ))}

        {graded.map((asg, idx) => (
          <div
            key={`grade-${idx}`}
            className="inline-flex items-center gap-2 bg-warning/10 border border-warning/20 rounded-md px-2 py-1 max-w-fit"
          >
            <span className="text-[10px] font-bold text-warning bg-warning/20 px-1 rounded">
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
