import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { ALL_VALUE } from "@/lib/constants"
import {
  AssignmentStatus,
  Course,
  CourseStatus,
  Lesson,
  LessonType,
  Module,
  User,
  UserProgress,
} from "@prisma/client"
import { Control } from "react-hook-form"

export interface BaseSettingsFieldProps {
  control: Control<CreateCourseInput>
  name: keyof CreateCourseInput
  label: string
}

export type FilterStatus = CourseStatus | typeof ALL_VALUE

export type LessonDetail = Lesson & {
  userProgress: Pick<UserProgress, "isCompleted">[]
  isLocked?: boolean
}

export type ModuleDetail = Module & {
  lessons: LessonDetail[]
}

export interface ModuleWithLessons extends Module {
  lessons: Lesson[]
}

export type CourseDetailData = Course & {
  teacher: Pick<User, "id" | "name" | "email" | "image">
  modules: ModuleDetail[]
  _count: {
    enrollments: number
    modules: number
  }
  enrollment: {
    progress: number
    lastActiveAt: Date | null
    completedAt: Date | null
  } | null
}

export enum DerivedEnrollmentStatus {
  ActiveOnly = "active_only",
  InProgress = "in_progress",
  Completed = "completed",
}
export enum StudentCourseFilterStatus {
  ALL = "ALL",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}
// Result type for each student
export interface CourseStudentResult {
  id: string
  studentId: string
  studentName: string | null
  studentEmail: string
  studentImage: string | null
  studentCode: string
  enrollmentDate: Date
  progress: number
  completedAt: Date | null
  lastActiveAt: Date
  status: DerivedEnrollmentStatus
}

// Stats type
export interface CourseStudentsStats {
  total: number
  activeOnly: number
  inProgress: number
  completed: number
}

// Available student result
export interface AvailableStudentResult {
  id: string
  name: string | null
  email: string
  image: string | null
  studentCode: string
}

// Result type for each assignment in gradebook
export interface GradebookAssignmentResult {
  lessonId: string
  lessonTitle: string
  assignmentId: string
  assignmentTitle: string
  assignmentStatus: AssignmentStatus
  duration: number | null
  maxScore: number
  submittedCount: number
  totalStudents: number
  avgScore: number | null
  pendingCount: number
}

// Stats type
export interface GradebookStats {
  totalAssignments: number
  totalSubmissions: number
  pendingReview: number
  avgScore: number | null
}

// Type cho enrolled course với progress
export interface EnrolledCourse {
  id: string
  courseId: string
  title: string
  description: string | null
  imageUrl: string | null
  lessonCount: number
  progress: number
  lastActiveAt: Date | null
  enrollmentDate: Date
  teacher: {
    name: string | null
    image: string | null
  }
}
export interface LessonFormData {
  title: string
  type: LessonType
  duration?: number
  content?: string
  videoUrl?: string
  assignmentId?: string | null
}
export interface PreviewLesson {
  id: string
  title: string
  description?: string
  type: LessonType
  duration: number
  content: string | null
  videoUrl: string | null
}
