import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { AssignmentStat } from "@/lib/types/report.types"
import { CircleCheck, Clock, FileText } from "lucide-react"

export const ReportAssignments = ({ assignments }: { assignments: AssignmentStat[] }) => (
  <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
    <div className="flex items-center gap-2 text-foreground">
      <FileText size={20} strokeWidth={1.5} />
      <h4 className="font-semibold text-base">Kết quả bài tập</h4>
    </div>

    <div className="flex flex-col gap-3">
      {assignments.length > 0 ? (
        assignments.map((item, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center p-3 rounded-[14px] border-[0.8px] border-border/60 bg-transparent hover:bg-muted/20 transition-colors"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-foreground truncate max-w-[180px]">
                {item.title}
              </span>
              <span className="text-xs text-muted-foreground">
                {item.score !== null
                  ? `Nộp ngày: ${new Date().toLocaleDateString("en-GB")}`
                  : "Đang chờ chấm"}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                  item.score !== null
                    ? "bg-[var(--completed)]/10 border-[var(--completed)]/20 text-[var(--completed)]"
                    : "bg-muted/50 border-border text-muted-foreground"
                }`}
              >
                {item.score !== null ? `${item.score}/${item.maxScore}` : "--/--"}
              </span>

              {/* Icon Check */}
              {item.score !== null ? (
                <CircleCheck size={18} className="text-[var(--completed)]" />
              ) : (
                <Clock size={18} className="text-muted-foreground/60" />
              )}
            </div>
          </div>
        ))
      ) : (
        <div className="py-6 text-center">
          <p className="text-xs text-muted-foreground italic">
            {REPORT_CONFIG.TITLES.EMPTY_ASSIGNMENT}
          </p>
        </div>
      )}
    </div>
  </div>
)
