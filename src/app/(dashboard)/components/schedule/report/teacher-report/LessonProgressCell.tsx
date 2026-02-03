import { Badge } from "@/components/ui/badge"
import { TableCell } from "@/components/ui/table"
import { LessonProgressCellProps } from "@/lib/types/report.types"

export const LessonProgressCell = ({ lessons }: LessonProgressCellProps) => {
  const displayLessons = lessons.slice(0, 3)
  const remainingCount = lessons.length - 3

  return (
    <TableCell className="align-middle py-4">
      <div className="flex items-center gap-2 w-full overflow-hidden">
        <div className="flex items-baseline gap-1 whitespace-nowrap shrink-0">
          <span className="text-sm font-bold text-primary">{lessons.length} bài</span>
          <span className="text-sm font-bold text-muted-foreground">:</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-hidden">
          {displayLessons.length > 0 ? (
            <>
              {displayLessons.map((l, idx) => (
                <Badge
                  key={idx}
                  variant="secondary"
                  className="px-2 py-0.5 text-[11px] font-normal border-border bg-background hover:bg-muted text-foreground/80 truncate max-w-[80px] shrink-0"
                  title={l.title}
                >
                  {l.title}
                </Badge>
              ))}

              {remainingCount > 0 && (
                <Badge
                  variant="outline"
                  className="px-1.5 py-0.5 text-[10px] text-muted-foreground shrink-0 whitespace-nowrap"
                >
                  +{remainingCount}
                </Badge>
              )}
            </>
          ) : (
            <span className="text-[11px] italic text-muted-foreground/50 whitespace-nowrap">
              --
            </span>
          )}
        </div>
      </div>
    </TableCell>
  )
}
