import createDailyReport from "@/app/(dashboard)/data/mutations/report/create-daily-report.mutation"
import getDailyStats from "@/app/(dashboard)/data/queries/schedule/get-daily-stats.query"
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
    if (data) {
      if (data.summary) setNote(data.summary)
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
      window.alert("Gửi báo cáo thất bại. Vui lòng thử lại!")
    }
  }

  const statsDisplay = useMemo(() => {
    const stats = data?.stats || {
      scheduledCount: 0,
      completedLessons: [],
      submittedAssignments: [],
      gradedAssignments: [],
    }

    const attendancePercent =
      stats.scheduledCount > 0 ? (stats.completedLessons.length / stats.scheduledCount) * 100 : 0
    const attendanceRateStr = `${stats.completedLessons.length}/${stats.scheduledCount}`

    const progressSummary = JSON.stringify({
      items: stats.completedLessons,
      scheduled: stats.scheduledCount,
    })

    const allAssignments = [...stats.submittedAssignments, ...stats.gradedAssignments]

    return {
      attendancePercent,
      attendanceRateStr,
      progressSummary,
      allAssignments,
    }
  }, [data])

  return {
    isOpen,
    setIsOpen,
    note,
    setNote,
    isLoading,
    isSubmitting,
    ...statsDisplay,
    submitReport,
  }
}
