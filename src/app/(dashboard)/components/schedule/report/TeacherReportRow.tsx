import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TableCell, TableRow } from "@/components/ui/table"
import { TeacherReportItem } from "@/lib/types/report.types"
import { CheckCircle2 } from "lucide-react"

export const TeacherReportRow = ({ report }: { report: TeacherReportItem }) => {
  const { student, completedLessons, submittedAssignments, gradedAssignments } = report

  const displayName = student.name || "Không tên"
  const displayInitial = displayName.charAt(0).toUpperCase()

  return (
    <TableRow className="hover:bg-muted/10 transition-colors">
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

      <TableCell className="align-top py-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-lg font-bold text-primary">{completedLessons.length}</span>
            <span className="text-xs text-muted-foreground">bài đã học</span>
          </div>

          {completedLessons.length > 0 ? (
            <div className="flex flex-col gap-1.5">
              {completedLessons.map((lesson, idx) => (
                <div key={idx} className="flex flex-col gap-0.5">
                  <div className="flex items-start gap-1.5 text-xs text-foreground/80">
                    <CheckCircle2 size={12} className="text-[var(--completed)] mt-0.5 shrink-0" />
                    <span className="line-clamp-1" title={lesson.title}>
                      {lesson.title}
                    </span>
                  </div>

                  {lesson.lateDays && lesson.lateDays > 0 && (
                    <span className="ml-4 text-[9px] text-[var(--destructive)] bg-[var(--destructive)]/10 px-1.5 py-0.5 rounded max-w-fit font-medium">
                      Muộn {lesson.lateDays} ngày
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <span className="text-[10px] italic text-muted-foreground/50">Chưa học bài nào</span>
          )}
        </div>
      </TableCell>

      <TableCell className="align-top py-4">
        <div className="flex flex-col gap-2">
          {submittedAssignments.map((asg, idx) => (
            <div
              key={`sub-${idx}`}
              className="inline-flex items-center gap-2 bg-[var(--info)]/10 border border-[var(--info)]/20 rounded-md px-2 py-1 max-w-fit"
            >
              <span className="text-[10px] font-bold text-[var(--info)] uppercase">Đã nộp</span>
              <span className="text-xs text-foreground/80 truncate max-w-[150px]" title={asg.title}>
                {asg.title}
              </span>
            </div>
          ))}

          {gradedAssignments.map((asg, idx) => (
            <div
              key={`grade-${idx}`}
              className="inline-flex items-center gap-2 bg-[var(--warning)]/10 border border-[var(--warning)]/20 rounded-md px-2 py-1 max-w-fit"
            >
              <span className="text-[10px] font-bold text-[var(--warning)] bg-[var(--warning)]/20 px-1 rounded">
                {asg.score}/{asg.maxScore}
              </span>
              <span className="text-xs text-foreground/80 truncate max-w-[150px]" title={asg.title}>
                {asg.title}
              </span>
            </div>
          ))}

          {submittedAssignments.length === 0 && gradedAssignments.length === 0 && (
            <span className="text-[10px] italic text-muted-foreground/50 mt-1">
              Không có hoạt động bài tập
            </span>
          )}
        </div>
      </TableCell>

      <TableCell className="text-right align-top py-4">
        <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md border border-border/50 whitespace-nowrap">
          {new Date(report.createdAt).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </TableCell>
    </TableRow>
  )
}
