"use client"

import { ReportAssignments } from "@/app/(dashboard)/components/schedule/report/ReportAssignments"
import createDailyReport from "@/app/(dashboard)/data/mutations/report/create-daily-report.mutation"
import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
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
import { AssignmentStat, LessonProgressStat } from "@/lib/types/report.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { BookOpen, FileText } from "lucide-react"
import { useState } from "react"

const ReportLessonList = ({ lessons, total }: { lessons: LessonProgressStat[]; total: number }) => (
  <div className="bg-card rounded-[22px] border border-border/60 shadow-sm p-6 flex flex-col gap-4">
    <div className="flex items-center gap-2 text-foreground">
      <BookOpen size={20} strokeWidth={1.5} />
      <h4 className="font-semibold text-base">Bài học đã hoàn thành</h4>
    </div>

    {lessons.length > 0 ? (
      <ul className="flex flex-col gap-2">
        {lessons.map((l) => (
          <li
            key={l.id}
            className="text-sm flex justify-between items-center p-3 rounded-[14px] border-[0.8px] border-border/60 bg-transparent"
          >
            <div className="flex flex-col gap-1">
              <span className="font-medium text-foreground">{l.title}</span>
              {l.lateDays && l.lateDays > 0 && (
                <span className="text-[10px] text-[var(--destructive)] font-medium italic">
                  Học muộn {l.lateDays} ngày so với lịch
                </span>
              )}
            </div>

            <span className="text-[10px] bg-[var(--completed)]/10 text-[var(--completed)] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
              Đã học
            </span>
          </li>
        ))}
      </ul>
    ) : (
      <div className="py-4 text-center">
        <p className="text-xs text-muted-foreground italic">Chưa hoàn thành bài học nào hôm nay.</p>
      </div>
    )}

    <div className="text-xs text-right text-muted-foreground border-t border-border/40 pt-3 mt-1">
      Tiến độ:{" "}
      <b>
        {lessons.length}/{total}
      </b>{" "}
      bài theo lịch
    </div>
  </div>
)

interface ReportDialogProps {
  date: Date
}

export const ReportDialog = ({ date }: ReportDialogProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [data, { refetch }] = useQuery(getDailyStats, { date }, { enabled: isOpen })
  const [createReport, { isPending: isLoading }] = useMutation(createDailyReport)

  const stats = data?.stats

  const handleSave = async () => {
    try {
      await createReport({ date })
      window.alert("Đã gửi báo cáo thành công!")
      setIsOpen(false)
      refetch()
    } catch (error) {
      console.error(error)
      window.alert("Lỗi khi gửi báo cáo. Vui lòng thử lại.")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          className="
            bg-[var(--chart-4)] hover:bg-[var(--chart-4)]/90 text-white 
            rounded-full h-[42px] px-6 gap-2 
            font-semibold text-sm shadow-md transition-all 
            hover:shadow-lg hover:scale-105 active:scale-95
            border-none
          "
        >
          <FileText size={18} />
          Báo cáo tiến độ
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md rounded-[22px] bg-background border-border max-h-[85vh] overflow-y-auto p-0 gap-0 block">
        {/* Header */}
        <div className="p-6 pb-2">
          <DialogHeader>
            <DialogTitle className="text-[var(--header-title)] text-lg">
              Báo cáo ngày {date.toLocaleDateString("vi-VN")}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-1.5">
              Tổng kết các hoạt động học tập và bài tập trong ngày.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-4">
          <ReportLessonList
            lessons={stats?.completedLessons || []}
            total={stats?.scheduledCount || 0}
          />

          <div className="space-y-2">
            <h5 className="text-sm font-medium text-muted-foreground px-1">Bài tập đã nộp</h5>
            <ReportAssignments
              assignments={(stats?.submittedAssignments as AssignmentStat[]) || []}
            />
          </div>

          <div className="space-y-2">
            <h5 className="text-sm font-medium text-muted-foreground px-1">Kết quả chấm điểm</h5>
            <ReportAssignments assignments={(stats?.gradedAssignments as AssignmentStat[]) || []} />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-2">
          <DialogFooter className="flex flex-row justify-end gap-3 sm:justify-end sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="rounded-[30px] h-[36px] px-[12px] border-[0.8px] border-[var(--input-border-custom)] bg-[var(--input-bg-custom)] text-foreground hover:bg-[var(--input-bg-custom)]/80 font-medium text-sm"
            >
              Đóng
            </Button>

            <Button
              onClick={handleSave}
              disabled={isLoading}
              className="rounded-[30px] h-[36px] px-[12px] bg-[var(--btn-bg-custom)] text-white hover:bg-[var(--btn-bg-custom)]/90 font-medium text-sm shadow-none border-none"
            >
              {isLoading ? "Đang gửi..." : "Gửi Báo Cáo"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
