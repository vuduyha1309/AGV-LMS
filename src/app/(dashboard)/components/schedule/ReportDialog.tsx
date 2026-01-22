"use client"

import { useMutation, useQuery } from "@blitzjs/rpc"
import { FileText } from "lucide-react"
import { useEffect, useState } from "react"
import { toast } from "sonner"

// UI Components
import { Button } from "@/app/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog"

// Custom Components
import { ReportAssignments } from "@/app/(dashboard)/components/schedule/report/ReportAssignments"
import { ReportAttendance } from "@/app/(dashboard)/components/schedule/report/ReportAttendance"
import { ReportChecklist } from "@/app/(dashboard)/components/schedule/report/ReportChecklist"
import { ReportLearningProgress } from "@/app/(dashboard)/components/schedule/report/ReportLearningProgress"

// Constants & Types
import { REPORT_CONFIG } from "@/lib/constants/report.constants"
import { AssignmentStat, ChecklistState } from "@/lib/types/report.types"

// API
import createDailyReport from "@/app/(dashboard)/data/mutations/create-daily-report.mutation"
import getDailyStats from "@/app/(dashboard)/data/queries/get-daily-stats.query"

interface ReportDialogProps {
  date: Date
}

export const ReportDialog = ({ date }: ReportDialogProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [stats, { refetch }] = useQuery(getDailyStats, { date }, { enabled: isOpen })
  const [createReport, { isPending: isLoading }] = useMutation(createDailyReport)

  const [checklist, setChecklist] = useState<ChecklistState>({
    attendance: false,
    assignment: false,
    study: false,
    participation: false,
  })

  useEffect(() => {
    if (stats?.existingReport?.checklist) {
      setChecklist(stats.existingReport.checklist as unknown as ChecklistState)
    }
  }, [stats])

  const handleSave = async () => {
    try {
      await createReport({
        date,
        checklist,
        attendanceRate: stats?.attendanceRate || "0/0",
        assignmentData: stats?.assignmentData || [],
        progressSummary: stats?.progressSummary || "",
      })
      toast.success("Đã lưu báo cáo thành công!")
      setIsOpen(false)
      refetch()
    } catch {
      toast.error("Lỗi khi lưu báo cáo")
    }
  }

  const toggleChecklist = (key: keyof ChecklistState) => {
    setChecklist((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 rounded-full text-xs gap-1.5 border border-border hover:bg-muted/50"
        >
          <FileText size={14} /> {REPORT_CONFIG.TITLES.TRIGGER_BTN}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-md rounded-[22px] bg-background border-border max-h-[85vh] overflow-y-auto p-0 gap-0 block">
        {/* Header */}
        <div className="p-6 pb-2">
          <DialogHeader>
            <DialogTitle className="text-[var(--header-title)] text-lg">
              {REPORT_CONFIG.TITLES.DIALOG} {date.toLocaleDateString("vi-VN")}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground mt-1.5">
              {REPORT_CONFIG.TITLES.DESC}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-4">
          <ReportAttendance
            rate={stats?.attendanceRate || "0/0"}
            percent={stats?.presentPercent || 0}
          />
          <ReportLearningProgress summary={stats?.progressSummary || "0/0"} />
          <ReportAssignments assignments={(stats?.assignmentData as AssignmentStat[]) || []} />
          <ReportChecklist checklist={checklist} onToggle={toggleChecklist} />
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
              {isLoading ? REPORT_CONFIG.TITLES.SAVING_BTN : REPORT_CONFIG.TITLES.SAVE_BTN}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}
