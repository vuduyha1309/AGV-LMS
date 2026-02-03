import {
  DashboardAssignment,
  MainData,
  ProgressInput,
  RawEnrollmentInput,
} from "@/lib/types/dashboard.types"
import { LessonType, SubmissionStatus } from "@prisma/client"

export const flattenEnrollmentLessons = (enrollment: RawEnrollmentInput) => {
  const allLessons = enrollment.course.modules.flatMap((m) => m.lessons)

  return {
    ...enrollment,
    course: {
      ...enrollment.course,
      lessons: allLessons,
    },
  }
}

export const extractAssignments = (
  enrollments: RawEnrollmentInput[],
  userProgress: ProgressInput[]
): DashboardAssignment[] => {
  const assignments: DashboardAssignment[] = []
  const completedLessonIds = new Set(userProgress.map((p) => p.lessonId))

  enrollments.forEach((enrollment) => {
    enrollment.course.modules.forEach((module) => {
      module.lessons.forEach((lesson) => {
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
  })

  return assignments
}

export const calculateTeacherStats = (data: MainData | undefined) => {
  const defaultStats = {
    totalCourses: 0,
    coursesGrowth: 0,
    totalStudents: 0,
    studentsGrowth: 0,
    currentPending: 0,
    pendingGrowth: 0,
    currentAvg: 0,
    scoreGrowth: 0,
  }

  if (!data) return defaultStats

  const now = new Date()
  const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const { courses, enrollments, submissions } = data

  // A. COURSES
  const totalCourses = courses.length
  const coursesLastMonth = courses.filter((c) => new Date(c.createdAt) < startOfThisMonth).length
  const coursesGrowth = totalCourses - coursesLastMonth

  // B. STUDENTS
  const totalStudents = enrollments.length
  const studentsLastMonth = enrollments.filter(
    (e) => new Date(e.enrollmentDate) < startOfThisMonth
  ).length
  const studentsGrowth = totalStudents - studentsLastMonth

  // C. PENDING
  const currentPending = submissions.filter((s) => s.status === SubmissionStatus.SUBMITTED).length
  const pendingLastMonth = submissions.filter(
    (s) =>
      s.status === SubmissionStatus.SUBMITTED &&
      s.submittedAt &&
      new Date(s.submittedAt) < startOfThisMonth
  ).length
  const pendingGrowth = currentPending - pendingLastMonth

  // D. AVG SCORE
  const gradedSubmissions = submissions.filter(
    (s) => s.status === SubmissionStatus.GRADED && s.score !== null
  )

  const calculateAvg = (subs: typeof gradedSubmissions) => {
    if (subs.length === 0) return 0
    const totalPercent = subs.reduce((acc, curr) => {
      const score = curr.score || 0
      const maxScore = curr.assignment?.maxScore || 100
      return acc + (score / maxScore) * 100
    }, 0)
    return Math.round(totalPercent / subs.length)
  }

  const currentAvg = calculateAvg(gradedSubmissions)
  const gradedLastMonthList = gradedSubmissions.filter(
    (s) => s.gradedAt && new Date(s.gradedAt) < startOfThisMonth
  )
  const lastMonthAvg = calculateAvg(gradedLastMonthList)
  const scoreGrowth = parseFloat((currentAvg - lastMonthAvg).toFixed(1))

  return {
    totalCourses,
    coursesGrowth,
    totalStudents,
    studentsGrowth,
    currentPending,
    pendingGrowth,
    currentAvg,
    scoreGrowth,
  }
}

export const calculateTeacherChartData = (data: MainData | undefined) => {
  if (!data) return []
  return Array.from({ length: 7 }).map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const dateString = d.toDateString()
    const count = data.enrollments.filter(
      (e) => new Date(e.enrollmentDate).toDateString() === dateString
    ).length
    const dayName = d.toLocaleDateString("vi-VN", { weekday: "short" })
    return {
      name: dayName.replace("Th ", "Thứ "),
      value: count,
    }
  })
}
