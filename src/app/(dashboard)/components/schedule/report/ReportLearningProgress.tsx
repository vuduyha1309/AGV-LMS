import { Progress } from "@/components/ui/progress"
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { LessonProgressStat, ProgressSummaryJson } from "@/lib/types/report.types"
import { BookOpen } from "lucide-react"
import Image from "next/image"

interface ReportLearningProgressProps {
  summary?: string
  items?: LessonProgressStat[]
  scheduled?: number
}

export const ReportLearningProgress = ({
  summary,
  items: propItems,
  scheduled: propScheduled,
}: ReportLearningProgressProps) => {
  let items: LessonProgressStat[] = propItems || []
  let scheduled = propScheduled ?? 0

  if (summary && items.length === 0) {
    try {
      const parsed = JSON.parse(summary) as ProgressSummaryJson
      if (parsed && Array.isArray(parsed.items)) {
        items = parsed.items
        scheduled = typeof parsed.scheduled === "number" ? parsed.scheduled : 0
      }
    } catch (error) {
      // Silent fail
    }
  }

  const rawPercent = scheduled > 0 ? (items.length / scheduled) * 100 : 0
  const percent = Math.min(rawPercent, 100)

  const displayStr = `${items.length}/${scheduled}`

  return (
    <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
      <div className="flex items-center gap-2 text-foreground">
        <BookOpen size={20} strokeWidth={1.5} className="text-primary" />
        <h4 className="font-semibold text-base">Tiến độ học tập</h4>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Bài học hoàn thành</span>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-bold text-foreground">{displayStr}</span>
            <span className="text-xs text-muted-foreground">
              {REPORT_CONFIG.TITLES.UNIT_LESSON} theo lịch
            </span>
          </div>
        </div>

        <Progress value={percent} className="h-2.5 bg-muted/50" />

        <div className="flex flex-wrap gap-2 mt-2">
          {items.length > 0 ? (
            items.map((item) => {
              let badgeStyle = "bg-primary/10 border-primary/20 text-primary"
              let statusText = ""

              if ((item.lateDays ?? 0) > 0) {
                badgeStyle = "bg-destructive/10 border-destructive/20 text-destructive"
                statusText = `(Trễ ${item.lateDays}d)`
              } else if ((item.earlyDays ?? 0) > 0) {
                badgeStyle = "bg-blue-50 border-blue-200 text-blue-700"
                statusText = `(Sớm ${item.earlyDays}d)`
              }

              return (
                <div
                  key={item.id}
                  className={`text-[11px] px-2 py-1 rounded border flex items-center gap-1 ${badgeStyle}`}
                  title={item.title}
                >
                  <span className="truncate max-w-[150px]">{item.title}</span>
                  {statusText && <span className="font-bold ml-1">{statusText}</span>}
                </div>
              )
            })
          ) : (
            <div className="w-full py-4 flex flex-col items-center justify-center text-center">
              <div className="relative w-14 h-14 mb-2 opacity-50">
                <Image src="/Group 62475.svg" alt="No Progress" fill className="object-contain" />
              </div>
              <span className="text-xs text-muted-foreground italic">Chưa hoàn thành bài nào</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
