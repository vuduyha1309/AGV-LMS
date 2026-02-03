import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { TableCell } from "@/components/ui/table"
import { StudentInfoCellProps } from "@/lib/types/report.types"
import { Eye } from "lucide-react"

interface ExtendedStudentInfoCellProps extends StudentInfoCellProps {
  onViewDetail?: () => void
}

export const StudentInfoCell = ({ student, onViewDetail }: ExtendedStudentInfoCellProps) => {
  const displayName = student.name || "Không tên"
  const displayInitial = displayName.charAt(0).toUpperCase()

  return (
    <TableCell className="align-middle py-4 pl-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage src={student.image || undefined} />
            <AvatarFallback>{displayInitial}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm text-foreground">{displayName}</span>
            <span className="text-[11px] text-muted-foreground truncate max-w-[140px]">
              {student.email}
            </span>
          </div>
        </div>

        {onViewDetail && (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-all"
            onClick={onViewDetail}
            title="Xem chi tiết"
          >
            <Eye size={16} />
          </Button>
        )}
      </div>
    </TableCell>
  )
}
