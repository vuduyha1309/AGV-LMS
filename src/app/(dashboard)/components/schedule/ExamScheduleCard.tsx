import { ExamItem } from "@/app/(dashboard)/components/schedule/ExamItem"
import { Button } from "@/app/components/ui/button"
import { SCHEDULE_UI } from "@/lib/constants/schedule.constants"
import { Bell, FileText } from "lucide-react"
import React from "react"

type ExamData = React.ComponentProps<typeof ExamItem> & { id: string }

interface ExamScheduleCardProps {
  exams: ExamData[]
}

export const ExamScheduleCard: React.FC<ExamScheduleCardProps> = ({ exams }) => {
  return (
    <div className="bg-card rounded-[22px] border border-border/40 shadow-sm p-6 mb-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-foreground">
            <Bell size={20} className="text-foreground/70" />
            <span className="text-[16px] font-semibold">{SCHEDULE_UI.EXAM_CARD.TITLE}</span>
          </div>
          <p className="text-sm text-muted-foreground ml-7">{SCHEDULE_UI.EXAM_CARD.SUBTITLE}</p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="h-8 px-3 rounded-[30px] text-xs text-muted-foreground hover:text-foreground bg-muted/50 hover:bg-muted gap-1.5 border border-transparent"
        >
          <FileText size={14} />
          {SCHEDULE_UI.EXAM_CARD.REPORT_BTN}
        </Button>
      </div>

      <div className="space-y-0">
        {exams.length > 0 ? (
          exams.map((exam) => <ExamItem key={exam.id} {...exam} />)
        ) : (
          <div className="py-6 text-center border-[0.8px] border-dashed border-border/60 rounded-[14px] bg-muted/5">
            <p className="text-sm text-muted-foreground">{SCHEDULE_UI.EXAM_CARD.NO_DATA}</p>
          </div>
        )}
      </div>
    </div>
  )
}
