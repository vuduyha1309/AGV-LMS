// Re-export mutations for RPC system
export { CreateAssignmentSchema } from "./create-assignment/create-assignment.schema"
export type { CreateAssignmentInput } from "./create-assignment/create-assignment.schema"

// Create Course
export { CreateCourseSchema, LessonInputSchema, ModuleInputSchema } from "./create-course.schema"
export type { CreateCourseInput, LessonInput, ModuleInput } from "./create-course.schema"

// // Update Course
// export { UpdateCourseSchema } from "./update-course.schema"
// export type { UpdateCourseInput } from "./update-course.schema"

// Get Courses (list)
export { GetCoursesSchema } from "./list-courses.schema"
export type { CourseWithCounts, GetCoursesInput } from "./list-courses.schema"

// Get Course Detail
export { GetCourseDetailSchema } from "./course-detail.schema"
export type {
  CourseDetailData,
  GetCourseDetailInput,
  LessonDetail,
  ModuleDetail,
} from "./course-detail.schema"

// Update Assignment
export { UpdateAssignmentSchema } from "./update-assignment.schema"
export type { UpdateAssignmentInput } from "./update-assignment.schema"

// Discussions
export {
  CreateDiscussionSchema,
  CreateReplySchema,
  GetCourseDiscussionsSchema,
  GetDiscussionDetailSchema,
  ToggleLikeSchema,
} from "./discussion.schema"
export type {
  CreateDiscussionInput,
  CreateReplyInput,
  GetCourseDiscussionsInput,
  GetDiscussionDetailInput,
  ToggleLikeInput,
} from "./discussion.schema"

// Course Students
export {
  CourseStudentsInputSchema,
  DerivedEnrollmentStatus,
  deriveEnrollmentStatus,
} from "./course-students.schema"
export type {
  CourseStudentResult,
  CourseStudentsInput,
  CourseStudentsStats,
} from "./course-students.schema"
export { EnrollStudentsSchema, GetAvailableStudentsSchema } from "./enroll-students.schema"
export type { AvailableStudentResult, EnrollStudentsInput } from "./enroll-students.schema"
