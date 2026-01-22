import { Progress } from "@/app/components/ui/progress"
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { parseLearningProgress } from "@/lib/helpers/report.helper"
import { BookOpen } from "lucide-react"

export const ReportLearningProgress = ({ summary }: { summary: string }) => {
  const { percent, display } = parseLearningProgress(summary)

  return (
    <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center gap-2 text-foreground">
        <BookOpen size={20} strokeWidth={1.5} />
        <h4 className="font-semibold text-base">Tiến độ học tập</h4>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Bài học hoàn thành</span>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-bold text-foreground">{display}</span>
            <span className="text-sm font-normal text-muted-foreground">
              {REPORT_CONFIG.TITLES.UNIT_LESSON}
            </span>
          </div>
        </div>

        <Progress value={percent} className="h-2.5 bg-muted/50" />

        <p className="text-xs text-right text-muted-foreground font-medium">
          {Math.round(percent)}% hoàn thành
        </p>
      </div>
    </div>
  )
}
