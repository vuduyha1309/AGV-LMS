import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { TableCell, TableRow } from "@/app/components/ui/table"
import { TEACHER_REPORT_CONFIG } from "@/lib/constants/report.constants"
import { ChecklistState, TeacherReportItem } from "@/lib/types/report.types"

export const TeacherReportRow = ({ report }: { report: TeacherReportItem }) => {
  const { CHECKLIST_MAPPING, MESSAGES } = TEACHER_REPORT_CONFIG
  const { student, assignmentData, checklist } = report

  return (
    <TableRow className="hover:bg-muted/10 transition-colors">
      {/* 1. Student */}
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 border border-border">
            <AvatarImage src={student.avatarUrl} />
            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-foreground">{student.name}</span>
            <span className="text-[10px] text-muted-foreground truncate max-w-[120px]">
              {student.email}
            </span>
          </div>
        </div>
      </TableCell>

      {/* 2. Attendance / Progress*/}
      <TableCell>
        <div className="flex flex-col gap-1.5">
          <StatsRow value={report.attendanceRate} label="Điểm danh" />
          <StatsRow value={report.progressSummary} label="Bài học" />
        </div>
      </TableCell>

      {/* 3. results */}
      <TableCell>
        <div className="flex flex-col gap-1.5">
          {assignmentData?.length > 0 ? (
            assignmentData.map((asg, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 max-w-[180px] text-xs"
              >
                <span className="truncate text-foreground" title={asg.title}>
                  {asg.title}
                </span>
                <span
                  className={`font-bold px-1.5 py-0.5 rounded ${
                    asg.score !== null
                      ? "bg-[var(--completed)]/10 text-[var(--completed)]"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {asg.score !== null ? `${asg.score}` : "--"}
                </span>
              </div>
            ))
          ) : (
            <span className="text-[10px] italic text-muted-foreground/50">
              {MESSAGES.NO_ASSIGNMENT}
            </span>
          )}
        </div>
      </TableCell>

      {/* 4. Checklist */}
      <TableCell>
        <div className="flex flex-wrap gap-2">
          {Object.keys(CHECKLIST_MAPPING).map((key) => {
            if (!checklist?.[key as keyof ChecklistState]) return null
            const config = CHECKLIST_MAPPING[key]
            return (
              <span
                key={key}
                className={`text-[10px] font-semibold px-2.5 py-1 rounded-[6px] border whitespace-nowrap shadow-sm ${config?.className}`}
              >
                {config?.label}
              </span>
            )
          })}
          {!Object.values(checklist || {}).some(Boolean) && (
            <span className="text-[10px] text-muted-foreground italic">
              {MESSAGES.NO_CHECKLIST}
            </span>
          )}
        </div>
      </TableCell>

      {/* 5. time */}
      <TableCell className="text-right">
        <span className="text-xs font-medium text-muted-foreground bg-muted/50 px-2 py-1 rounded-md border border-border/50">
          {new Date(report.createdAt).toLocaleTimeString("vi-VN", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </TableCell>
    </TableRow>
  )
}

const StatsRow = ({ value, label }: { value: string; label: string }) => (
  <div className="flex items-center gap-2 text-xs">
    <span className="font-bold text-foreground min-w-[30px]">
      {value && value.includes("/") ? value : "0/0"}
    </span>
    <span className="text-[10px] text-muted-foreground uppercase font-medium">{label}</span>
  </div>
)
