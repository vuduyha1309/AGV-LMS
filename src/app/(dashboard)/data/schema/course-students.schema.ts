import { DerivedEnrollmentStatus } from "@/lib/types/course.types"
import { z } from "zod"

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
  // if (progress > 0) return DerivedEnrollmentStatus.InProgress
  return DerivedEnrollmentStatus.ActiveOnly
}
