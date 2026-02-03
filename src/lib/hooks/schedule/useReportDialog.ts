import createDailyReport from "@/app/(dashboard)/data/mutations/report/create-daily-report.mutation"
import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
import { AssignmentStat, LessonProgressStat } from "@/lib/types/report.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useEffect, useMemo, useState } from "react"

export const useReportDialog = (date: Date) => {
  const [isOpen, setIsOpen] = useState(false)
  const [note, setNote] = useState("")

  const [data, { isLoading, refetch }] = useQuery(
    getDailyStats,
    { date },
    {
      enabled: isOpen,
      suspense: false,
      refetchOnWindowFocus: false,
    }
  )

  const [createReportMutation, { isPending: isSubmitting }] = useMutation(createDailyReport)

  useEffect(() => {
    if (data && data.summary) {
      setNote(data.summary)
    }
  }, [data])

  const submitReport = async () => {
    try {
      await createReportMutation({
        date: date,
        note: note,
      })
      window.alert("Gửi báo cáo thành công!")
      setIsOpen(false)
      refetch()
    } catch (error) {
      console.error(error)
      window.alert("Gửi báo cáo thất bại. Vui lòng thử lại.")
    }
  }

  interface StatsDisplay {
    progressSummary: string
    submittedAssignments: AssignmentStat[]
    gradedAssignments: AssignmentStat[]
  }

  const statsDisplay = useMemo<StatsDisplay>(() => {
    const stats = data?.stats || {
      scheduledCount: 0,
      completedLessons: [] as LessonProgressStat[],
      submittedAssignments: [] as AssignmentStat[],
      gradedAssignments: [] as AssignmentStat[],
    }

    const progressSummary = JSON.stringify({
      items: stats.completedLessons,
      scheduled: stats.scheduledCount,
    })

    return {
      progressSummary,
      submittedAssignments: stats.submittedAssignments,
      gradedAssignments: stats.gradedAssignments,
    }
  }, [data])

  return {
    isOpen,
    setIsOpen,
    note,
    setNote,
    isLoading,
    isSubmitting,
    data,
    ...statsDisplay,
    submitReport,
  }
}
