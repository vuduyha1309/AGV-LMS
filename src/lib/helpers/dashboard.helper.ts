import { LessonType } from "@prisma/client"

interface RawLesson {
  id: string
  title: string
  duration: number | null
  type: LessonType
  position: number
}

interface RawModule {
  id: string
  title: string
  lessons: RawLesson[]
}

interface RawCourse {
  id: string
  title: string
  imageUrl: string | null
  modules: RawModule[]
}

export interface RawEnrollmentInput {
  id: string
  studentId: string
  courseId: string
  course: RawCourse
  enrollmentDate: Date
  lastActiveAt: Date
  progress: number
  completedAt: Date | null
  [key: string]: unknown
}

export interface ProgressInput {
  lessonId: string
}

export interface DashboardAssignment {
  id: string
  title: string
  courseTitle: string
  duration: number
  status: "COMPLETED" | "PENDING"
  dueDate: Date | null
  createdAt: Date
}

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
