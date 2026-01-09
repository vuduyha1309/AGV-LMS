import { z } from "zod"

export enum DerivedEnrollmentStatus {
  ActiveOnly = "active_only",
  InProgress = "in_progress",
  Completed = "completed",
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
// Input schema for query
export const CourseStudentsInputSchema = z.object({
  courseId: z.string(),
  filter: z.nativeEnum(DerivedEnrollmentStatus).optional(),
})

export type CourseStudentsInput = z.infer<typeof CourseStudentsInputSchema>

// Enrollment status derived from data

export function deriveEnrollmentStatus(
  progress: number,
  completedAt: Date | null
): DerivedEnrollmentStatus {
  if (completedAt) return DerivedEnrollmentStatus.Completed
  if (progress > 0) return DerivedEnrollmentStatus.InProgress
  return DerivedEnrollmentStatus.ActiveOnly
}
