import { ActivityLogItem } from "@/lib/helpers/activity-helper"
import { LessonType, SubmissionStatus, SystemActivityLog, User } from "@prisma/client"

export interface ActivityMetadata {
  description?: string
  [key: string]: unknown
}

export interface QuickCourse {
  id: string
  title: string
  status: string
}

export interface RightPanelProps {
  activities: ActivityLogItem[]
  quickCourses: QuickCourse[]
  role?: "teacher" | "student"
}

export type RawLesson = {
  id: string
  title: string
  duration: number | null
  type: LessonType
  position: number
}

export type RawModule = {
  id: string
  title: string
  lessons: RawLesson[]
}

export type RawCourse = {
  id: string
  title: string
  imageUrl: string | null
  modules: RawModule[]
}

export type RawEnrollmentInput = {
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

export type ProgressInput = {
  lessonId: string
}

export type DashboardAssignment = {
  id: string
  title: string
  courseTitle: string
  duration: number
  status: "COMPLETED" | "PENDING"
  dueDate: Date | null
  createdAt: Date
}

export type MainData = {
  courses: { id: string; createdAt: Date }[]
  enrollments: { id: string; enrollmentDate: Date; studentId: string }[]
  submissions: {
    id: string
    status: SubmissionStatus
    score: number | null
    gradedAt: Date | null
    submittedAt: Date | null
    assignment: { maxScore: number }
  }[]
}

export type FlattenedCourse = {
  id: string
  title: string
  imageUrl: string | null
  lessons: RawLesson[]
}

export type FlattenedEnrollment = {
  id: string
  studentId: string
  courseId: string
  enrollmentDate: Date
  lastActiveAt: Date
  progress: number
  completedAt: Date | null
  course: FlattenedCourse
}

export type StudentProgressItem = {
  lessonId: string
  completedAt: Date | null
  lesson: { duration: number | null }
}

export type StudentSubmissionItem = {
  id: string
  assignmentId: string
  status: SubmissionStatus | string
  submittedAt: Date | null
  createdAt?: Date
  assignment?: {
    duration: number | null
    createdAt: Date
  }
}

export type StudentDashboardInput = {
  enrollments: FlattenedEnrollment[]
  userProgress: StudentProgressItem[]
  submissions: StudentSubmissionItem[]
  recentActivities: Pick<
    SystemActivityLog,
    "id" | "action" | "entityType" | "entityId" | "createdAt" | "metadata"
  >[]
  studentProfile: Partial<User> | null
}
