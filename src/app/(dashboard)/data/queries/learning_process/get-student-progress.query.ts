import { resolver } from "@blitzjs/rpc"
import db from "db"

function calculateStreak(dates: Date[]): number {
  if (dates.length === 0) return 0

  const uniqueDates = Array.from(new Set(dates.map((d) => d.toISOString().split("T")[0])))
    .sort()
    .reverse()

  if (uniqueDates.length === 0) return 0

  const today = new Date().toISOString().split("T")[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0]

  const lastActivity = uniqueDates[0]
  if (lastActivity !== today && lastActivity !== yesterday) {
    return 0
  }

  let streak = 0
  let currentDateString = uniqueDates[0]

  for (let i = 0; i < uniqueDates.length; i++) {
    const checkDateString = uniqueDates[i] as string

    const current = new Date(currentDateString as string)
    const check = new Date(checkDateString)
    const diffTime = Math.abs(current.getTime() - check.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (i === 0) {
      streak++
    } else if (diffDays === 1) {
      streak++
      currentDateString = checkDateString
    } else {
      break
    }
  }

  return streak
}

export default resolver.pipe(resolver.authorize(), async (_, ctx) => {
  const userId = ctx.session.userId

  const enrollments = await db.enrollment.findMany({
    where: { studentId: userId },
    include: {
      course: { select: { id: true, title: true } },
    },
    orderBy: { lastActiveAt: "desc" },
  })

  const userProgress = await db.userProgress.findMany({
    where: { studentId: userId, isCompleted: true },
    select: { completedAt: true },
    orderBy: { completedAt: "desc" },
  })

  const submissions = await db.submission.findMany({
    where: { studentId: userId, status: "GRADED" },
    include: {
      assignment: { select: { title: true, maxScore: true } },
    },
    orderBy: { submittedAt: "desc" },
    take: 5,
  })

  //  Hoàn thành tổng thể
  const totalProgressSum = enrollments.reduce((acc, curr) => acc + curr.progress, 0)
  const overallProgress =
    enrollments.length > 0 ? Math.round(totalProgressSum / enrollments.length) : 0

  //  Chuỗi học tập
  const activityDates = [
    ...userProgress.map((p) => p.completedAt).filter((d): d is Date => !!d),
    ...submissions.map((s) => s.submittedAt).filter((d): d is Date => !!d),
  ]
  const learningStreak = calculateStreak(activityDates)

  //  Chi tiết khóa học
  const courseDetails = enrollments.map((en) => ({
    id: en.courseId,
    title: en.course.title,
    progress: Math.round(en.progress),
  }))

  //  Điểm số gần đây
  const recentGrades = submissions
    .map((sub) => {
      const maxScore = sub.assignment.maxScore || 100
      const score = sub.score || 0
      const percentage = Math.round((score / maxScore) * 100)

      return {
        id: sub.id,
        title: sub.assignment.title || "Bài tập không tên",
        score: score,
        maxScore: maxScore,
        percentage: percentage,
      }
    })
    .reverse()

  return {
    overallProgress,
    learningStreak,
    courseDetails,
    recentGrades,
  }
})
