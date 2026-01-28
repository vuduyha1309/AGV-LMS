import { TableCell } from "@/components/ui/table"
import { LessonProgressCellProps } from "@/lib/types/report.types"

export const LessonProgressCell = ({ lessons }: LessonProgressCellProps) => {
  return (
    <TableCell className="align-top py-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-2xl font-bold text-primary">{lessons.length}</span>
          <span className="text-xs text-muted-foreground">bài</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {lessons.length > 0 ? (
            lessons.map((l, idx) => (
              <span
                key={idx}
                className="inline-block max-w-full truncate text-[11px] bg-muted/50 px-2 py-0.5 rounded border border-border/50 text-foreground/80"
                title={l.title}
              >
                {l.title}
              </span>
            ))
          ) : (
            <span className="text-[10px] italic text-muted-foreground/50">Không có</span>
          )}
        </div>
      </div>
    </TableCell>
  )
}
