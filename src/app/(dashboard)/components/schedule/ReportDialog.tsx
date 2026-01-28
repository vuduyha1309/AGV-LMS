"use client"

import { ReportAssignments } from "@/app/(dashboard)/components/schedule/report/ReportAssignments"
import { ReportAttendance } from "@/app/(dashboard)/components/schedule/report/ReportAttendance"
import { ReportLearningProgress } from "@/app/(dashboard)/components/schedule/report/ReportLearningProgress"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { useReportDialog } from "@/lib/hooks/schedule/useReportDialog"
import { ClipboardList, Loader2, Send } from "lucide-react"

interface ReportDialogProps {
  date: Date
}

export const ReportDialog = ({ date }: ReportDialogProps) => {
  const {
    isOpen,
    setIsOpen,
    note,
    setNote,
    isLoading,
    isSubmitting,
    attendancePercent,
    attendanceRateStr,
    progressSummary,
    allAssignments,
    submitReport,
  } = useReportDialog(date)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 shadow-sm hover:shadow-md transition-all rounded-full px-6 bg-[var(--chart-4)] hover:bg-[var(--chart-4)]/90 text-white border-none">
          <ClipboardList size={18} />
          <span className="hidden sm:inline">Báo cáo ngày</span>
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-[22px] p-0 gap-0 border-border/60">
        {/* HEADER */}
        <DialogHeader className="p-6 pb-4 border-b border-border/40 sticky top-0 bg-background/95 backdrop-blur z-10">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <ClipboardList className="text-primary" />
            {REPORT_CONFIG.TITLES.DIALOG}
            <span className="text-muted-foreground font-normal text-base ml-2">
              ({date.toLocaleDateString("vi-VN")})
            </span>
          </DialogTitle>
          <DialogDescription>{REPORT_CONFIG.TITLES.DESC}</DialogDescription>
        </DialogHeader>

        {/* BODY */}
        <div className="p-6 space-y-6">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-3 text-muted-foreground">
              <Loader2 className="animate-spin" size={32} />
              <p>Đang tải dữ liệu...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <ReportLearningProgress summary={progressSummary} />

                <ReportAttendance rate={attendanceRateStr} percent={attendancePercent} />

                <ReportAssignments assignments={allAssignments} />
              </div>

              <div className="flex flex-col h-full">
                <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-4 flex-1 h-full">
                  <h4 className="font-semibold text-base flex items-center gap-2 text-foreground">
                    <span className="text-xl"></span> Ghi chú cá nhân
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Ghi lại những vấn đề bạn gặp phải, câu hỏi cho giáo viên hoặc nội dung đã hoàn
                    thành trong ngày.
                  </p>

                  <Textarea
                    placeholder="Ghi chú của bạn..."
                    className="flex-1 min-h-[200px] resize-none border-border/60 focus:border-primary/50 bg-muted/20 text-base p-4"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <DialogFooter className="p-6 pt-4 border-t border-border/40 bg-muted/10 sticky bottom-0 z-10">
          <Button variant="ghost" onClick={() => setIsOpen(false)} disabled={isSubmitting}>
            Đóng
          </Button>
          <Button
            onClick={submitReport}
            disabled={isSubmitting || isLoading}
            className="gap-2 rounded-[30px] px-6 bg-[var(--btn-bg-custom)] text-white hover:bg-[var(--btn-bg-custom)]/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={16} /> Đang gửi...
              </>
            ) : (
              <>
                <Send size={16} /> Gửi báo cáo
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
