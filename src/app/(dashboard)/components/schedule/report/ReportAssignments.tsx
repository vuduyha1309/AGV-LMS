import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { AssignmentStat } from "@/lib/types/report.types"
import { CircleCheck, Clock, FileText } from "lucide-react"
import { Route } from "next"
import Image from "next/image"
import Link from "next/link"

export const ReportAssignments = ({ assignments }: { assignments: AssignmentStat[] }) => (
  <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
    <div className="flex items-center gap-2 text-foreground">
      <FileText size={20} strokeWidth={1.5} />
      <h4 className="font-semibold text-base">Kết quả bài tập</h4>
    </div>

    <div className="flex flex-col gap-3">
      {assignments.length > 0 ? (
        assignments.map((item, idx) => {
          const linkHref = item.link || "#"

          const score = item.score || 0
          const maxScore = item.maxScore || 10
          const colors = getScoreColor(score, maxScore)

          return (
            <Link key={idx} href={linkHref as Route} className="block group">
              <div className="flex justify-between items-center p-3 rounded-[14px] border-[0.8px] border-border/60 bg-transparent group-hover:bg-muted/20 transition-colors">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground truncate max-w-[180px] sm:max-w-[300px] group-hover:underline">
                    {item.title}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {item.score !== null
                      ? `Nộp ngày: ${new Date().toLocaleDateString("vi-VN")}`
                      : "Đang chờ chấm"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                      item.score !== null
                        ? `${colors.backgroundColor} ${colors.textColor}`
                        : "bg-muted/50 border-border text-muted-foreground"
                    }`}
                  >
                    {item.score !== null ? `${item.score}/${item.maxScore}` : "--/--"}
                  </span>

                  {item.score !== null ? (
                    <CircleCheck size={18} className={colors.textColor} />
                  ) : (
                    <Clock size={18} className="text-muted-foreground/60" />
                  )}
                </div>
              </div>
            </Link>
          )
        })
      ) : (
        <div className="py-6 flex flex-col items-center justify-center text-center">
          <div className="relative w-16 h-16 mb-2 opacity-60">
            <Image
              src="/Group 62469.svg"
              alt="No Graded Assignments"
              fill
              className="object-contain"
            />
          </div>
          <p className="text-xs text-muted-foreground italic">
            Chưa có bài tập nào được chấm điểm.
          </p>
        </div>
      )}
    </div>
  </div>
)
