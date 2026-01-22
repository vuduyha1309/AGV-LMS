import { Progress } from "@/app/components/ui/progress"
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { Clock } from "lucide-react"

interface Props {
  rate: string
  percent: number
}

export const ReportAttendance = ({ rate, percent }: Props) => {
  return (
    <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-6">
      {/* 1. Header: Icon + Title */}
      <div className="flex items-center gap-2 text-foreground">
        <Clock size={20} strokeWidth={1.5} />
        <h4 className="font-semibold text-base">
          {REPORT_CONFIG.TITLES.ATTENDANCE.replace("⏱️ ", "")}
        </h4>
      </div>

      {/* 2. Content Block */}
      <div className="flex flex-col gap-3">
        {/* Row: Label & Value */}
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-muted-foreground">Tỷ lệ có mặt</span>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-bold text-foreground">{rate}</span>
            <span className="text-sm font-normal text-muted-foreground">
              {REPORT_CONFIG.TITLES.UNIT_SESSION}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <Progress value={percent || 0} className="h-2 bg-muted/50" />

        <p className="text-xs text-right text-muted-foreground font-medium">
          {Math.round(percent || 0)}% có mặt
        </p>
      </div>
    </div>
  )
}
