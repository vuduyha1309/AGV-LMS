import { TableCell } from "@/components/ui/table"
import { LessonProgressCellProps } from "@/lib/types/report.types"

export const LessonProgressCell = ({ lessons }: LessonProgressCellProps) => {
  const displayLessons = lessons.slice(0, 3)
  const remainingCount = lessons.length - 3

  return (
    <TableCell className="align-top py-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-2xl font-bold text-primary">{lessons.length}</span>
          <span className="text-xs text-muted-foreground">bài</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {displayLessons.length > 0 ? (
            <>
              {displayLessons.map((l, idx) => (
                <span
                  key={idx}
                  className="inline-block max-w-full truncate text-[11px] bg-muted/50 px-2 py-0.5 rounded border border-border/50 text-foreground/80"
                  title={l.title}
                >
                  {l.title}
                </span>
              ))}

              {remainingCount > 0 && (
                <span className="inline-block text-[10px] bg-primary/10 px-2 py-0.5 rounded border border-primary/20 text-primary font-medium">
                  +{remainingCount} khác...
                </span>
              )}
            </>
          ) : (
            <span className="text-[10px] italic text-muted-foreground/50">Không có</span>
          )}
        </div>
      </div>
    </TableCell>
  )
}
