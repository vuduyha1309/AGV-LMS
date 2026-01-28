import {
  DashboardAssignment,
  FlattenedEnrollment,
  StudentDashboardInput,
  StudentProgressItem,
} from "@/lib/types/dashboard.types"
import { LessonType } from "@prisma/client"

export const extractAssignments = (
  enrollments: FlattenedEnrollment[],
  userProgress: StudentProgressItem[]
): DashboardAssignment[] => {
  const assignments: DashboardAssignment[] = []
  const completedLessonIds = new Set(userProgress.map((p) => p.lessonId))

  enrollments.forEach((enrollment) => {
    enrollment.course.lessons.forEach((lesson) => {
      if (lesson.type === LessonType.ASSIGNMENT) {
        const isCompleted = completedLessonIds.has(lesson.id)

        assignments.push({
          id: lesson.id,
          title: lesson.title,
          courseTitle: enrollment.course.title,
          duration: lesson.duration || 0,
          status: isCompleted ? "COMPLETED" : "PENDING",
          dueDate: null,
          createdAt: new Date(),
        })
      }
    })
  })

  return assignments
}

export const calculateStudentDashboard = (data: StudentDashboardInput) => {
  const { enrollments, userProgress, submissions, recentActivities, studentProfile } = data

  const assignments = extractAssignments(enrollments, userProgress)

  const now = new Date()
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const currentDay = now.getDay()
  const diffToMonday = currentDay === 0 ? 6 : currentDay - 1
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - diffToMonday)
  startOfWeek.setHours(0, 0, 0, 0)

  const startOfLastWeek = new Date(startOfWeek)
  startOfLastWeek.setDate(startOfWeek.getDate() - 7)

  // 1. Courses
  const totalCourses = enrollments.length
  const coursesLastMonth = enrollments.filter(
    (e) => new Date(e.enrollmentDate) < startOfThisMonth
  ).length
  const coursesGrowth = totalCourses - coursesLastMonth

  // 2. Hours
  const calculateHours = (progressList: StudentProgressItem[]) =>
    progressList.reduce((acc, curr) => acc + (curr.lesson.duration || 0), 0) / 60

  const totalHours = parseFloat(calculateHours(userProgress).toFixed(1))

  const progressThisWeek = userProgress.filter(
    (p) => p.completedAt && new Date(p.completedAt) >= startOfWeek
  )
  const progressLastWeek = userProgress.filter(
    (p) =>
      p.completedAt &&
      new Date(p.completedAt) >= startOfLastWeek &&
      new Date(p.completedAt) < startOfWeek
  )

  const hoursThisWeek = calculateHours(progressThisWeek)
  const hoursLastWeek = calculateHours(progressLastWeek)

  let hoursGrowthPercent = 0
  if (hoursLastWeek > 0) {
    hoursGrowthPercent = Math.round(((hoursThisWeek - hoursLastWeek) / hoursLastWeek) * 100)
  } else if (hoursThisWeek > 0) {
    hoursGrowthPercent = 100
  }

  // 3. Lessons
  const totalCompletedLessons = userProgress.length
  const lessonsGrowth = progressThisWeek.length

  // 4. Pending
  const submittedIds = new Set(submissions.map((s) => s.assignmentId))
  const pendingAssignments = assignments.filter((a) => !submittedIds.has(a.id))
  const totalPending = pendingAssignments.length

  // 5. Due Tomorrow Logic
  const tomorrowStart = new Date(now)
  tomorrowStart.setDate(tomorrowStart.getDate() + 1)
  tomorrowStart.setHours(0, 0, 0, 0)

  const tomorrowEnd = new Date(tomorrowStart)
  tomorrowEnd.setDate(tomorrowEnd.getDate() + 1)

  const dueTomorrowCount = pendingAssignments.filter((a) => {
    if (!a.createdAt || !a.duration) return false
    const createdTime = new Date(a.createdAt).getTime()
    const durationInMs = a.duration * 60 * 1000 // duration tính bằng phút
    const expireTime = new Date(createdTime + durationInMs)
    return expireTime >= tomorrowStart && expireTime < tomorrowEnd
  }).length

  // --Chart Data ---
  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const day = new Date(startOfWeek)
    day.setDate(day.getDate() + i)

    const dailyProgress = userProgress.filter(
      (p) => p.completedAt && new Date(p.completedAt).toDateString() === day.toDateString()
    )

    const dailyHours = calculateHours(dailyProgress)

    let dayName = day.toLocaleDateString("vi-VN", { weekday: "short" })
    dayName = dayName.replace("Th ", "Th").replace("CN", "CN")
    if (day.getDay() === 0) dayName = "CN"

    return { name: dayName, value: parseFloat(dailyHours.toFixed(1)) }
  })

  // ---Active Courses List ---
  const activeCourses = [...enrollments]
    .sort((a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime())
    .map((e) => ({
      id: e.course.id,
      title: e.course.title,
      imageUrl: e.course.imageUrl,
      progress: e.progress,
      status: "PUBLISHED",
    }))

  return {
    stats: {
      totalCourses,
      coursesGrowth,
      totalHours,
      hoursGrowthPercent,
      totalCompletedLessons,
      lessonsGrowth,
      totalPending,
      dueTomorrowCount,
    },
    chartData,
    activeCourses,
    recentActivities: recentActivities || [],
    studentName: studentProfile?.name || "Sinh viên",
  }
}
