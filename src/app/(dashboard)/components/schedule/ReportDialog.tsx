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
import { Textarea } from "@/components/ui/textarea"
import { AssignmentStat, LessonProgressStat } from "@/lib/types/report.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { BookOpen, Flag } from "lucide-react"
import { useEffect, useState } from "react"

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
  const [note, setNote] = useState("")
  const [data, { refetch }] = useQuery(getDailyStats, { date }, { enabled: isOpen })
  const [createReport, { isPending: isLoading }] = useMutation(createDailyReport)

  const stats = data?.stats

  useEffect(() => {
    if (data?.existingReport?.note) {
      setNote(data.existingReport.note)
    }
  }, [data?.existingReport])

  const handleSave = async () => {
    try {
      await createReport({ date, note })
      window.alert("Đã lưu và gửi báo cáo thành công!")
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
        <Button className="gap-2 h-10 rounded-3xl px-6 bg-primary shadow-xl shadow-primary/20 font-bold text-primary-foreground hover:bg-primary/90 border-none transition-all hover:scale-105 active:scale-95">
          <Flag size={18} />
          Báo cáo ngày
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md rounded-[22px] bg-background border-border max-h-[85vh] overflow-y-auto p-0 gap-0 block">
        {/* Header */}
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-xl text-[var(--header-title)]">Báo cáo học tập</DialogTitle>
          <DialogDescription>
            Tổng kết hoạt động ngày {date.toLocaleDateString("vi-VN")}
          </DialogDescription>
        </DialogHeader>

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

          <div className="space-y-2">
            <h5 className="text-sm font-medium text-muted-foreground px-1">Ghi chú thêm</h5>
            <Textarea
              placeholder="Nhập ghi chú, khó khăn gặp phải hoặc câu hỏi cho giáo viên..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="min-h-[100px] rounded-xl resize-none bg-muted/20 focus-visible:ring-primary"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 pt-2 border-t border-border/40 bg-muted/10">
          <DialogFooter className="flex flex-row justify-end gap-3 sm:justify-end sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="rounded-full px-4 border-border/60 hover:bg-muted"
            >
              Đóng
            </Button>

            <Button
              onClick={handleSave}
              disabled={isLoading}
              className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-md font-semibold px-6"
            >
              {isLoading ? "Đang gửi..." : "Gửi báo cáo"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
