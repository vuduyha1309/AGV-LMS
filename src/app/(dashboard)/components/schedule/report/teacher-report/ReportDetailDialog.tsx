"use client"

import { ReportAssignments } from "@/app/(dashboard)/components/schedule/report/ReportAssignments"
import { ReportLearningProgress } from "@/app/(dashboard)/components/schedule/report/ReportLearningProgress"
import { SubmittedExercises } from "@/app/(dashboard)/components/schedule/report/SubmittedExercises"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { TeacherReportItem } from "@/lib/types/report.types"
import { Clock, MessageSquare } from "lucide-react"

interface ReportDetailDialogProps {
  report: TeacherReportItem
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const ReportDetailDialog = ({ report, open, onOpenChange }: ReportDetailDialogProps) => {
  const {
    student,
    completedLessons,
    submittedAssignments,
    gradedAssignments,
    note,
    createdAt,
    scheduledCount,
  } = report

  const formattedTime = new Date(createdAt).toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  })
  const formattedDate = new Date(createdAt).toLocaleDateString("vi-VN")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[var(--radius)] border-border bg-card p-6">
        <DialogHeader className="border-b border-border pb-4 mb-4">
          <DialogTitle className="flex items-center gap-2 text-xl text-foreground">
            Chi tiết báo cáo: <span className="text-primary">{student.name}</span>
          </DialogTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <Clock size={14} />
            <span>
              Gửi lúc {formattedTime} ngày {formattedDate}
            </span>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <ReportLearningProgress items={completedLessons} scheduled={scheduledCount} />

            <SubmittedExercises items={submittedAssignments} />

            <ReportAssignments assignments={gradedAssignments} />
          </div>

          <div className="flex flex-col h-full">
            <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-4 flex-1 h-full max-h-[600px]">
              <h4 className="font-semibold text-base flex items-center gap-2 text-foreground">
                <MessageSquare size={18} className="text-[hsl(var(--chart-5))]" /> Ghi chú của sinh
                viên
              </h4>
              <div className="bg-muted/30 rounded-xl border border-border p-4 flex-1 overflow-y-auto">
                {note ? (
                  <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {note}
                  </p>
                ) : (
                  <p className="text-sm italic text-muted-foreground text-center pt-8">
                    Không có ghi chú
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
