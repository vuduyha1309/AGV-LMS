import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TableCell } from "@/components/ui/table"
import { StudentInfoCellProps } from "@/lib/types/report.types"

export const StudentInfoCell = ({ student }: StudentInfoCellProps) => {
  const displayName = student.name || "Không tên"
  const displayInitial = displayName.charAt(0).toUpperCase()

  return (
    <TableCell className="align-top py-4">
      <div className="flex items-center gap-3">
        <Avatar className="h-9 w-9 border border-border">
          <AvatarImage src={student.image || undefined} />
          <AvatarFallback>{displayInitial}</AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium text-sm text-foreground">{displayName}</span>
          <span className="text-[10px] text-muted-foreground truncate max-w-[150px]">
            {student.email}
          </span>
        </div>
      </div>
    </TableCell>
  )
}
