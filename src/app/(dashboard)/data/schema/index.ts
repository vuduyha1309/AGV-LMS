// Re-export mutations for RPC system
export { CreateAssignmentSchema } from "./create-assignment/create-assignment.schema"
export type { CreateAssignmentInput } from "./create-assignment/create-assignment.schema"

// Create Course
export { CreateCourseSchema, LessonInputSchema, ModuleInputSchema } from "./create-course.schema"
export type { CreateCourseInput, LessonInput, ModuleInput } from "./create-course.schema"

// Update Course
export { UpdateCourseSchema } from "./update-course.schema"
export type { UpdateCourseInput } from "./update-course.schema"

// Get Courses (list)
export { GetCoursesSchema } from "./list-courses.schema"
export type { CourseWithCounts, GetCoursesInput } from "./list-courses.schema"

// Get Course Detail
export { GetCourseDetailSchema } from "./course-detail.schema"
export type { GetCourseDetailInput } from "./course-detail.schema"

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
export { CourseStudentsInputSchema, deriveEnrollmentStatus } from "./course-students.schema"
export type { CourseStudentsInput } from "./course-students.schema"
export { EnrollStudentsSchema, GetAvailableStudentsSchema } from "./enroll-students.schema"
export type { EnrollStudentsInput } from "./enroll-students.schema"

export {
  GetCourseGradebookSchema,
  GetGradebookAssignmentsSchema,
  GetGradebookStatsSchema,
} from "./gradebook.schema"
export type {
  GetCourseGradebookInput,
  GetGradebookAssignmentsInput,
  GetGradebookStatsInput,
} from "./gradebook.schema"

// Student Courses
export { GetStudentCoursesSchema } from "./student-courses.schema"
export type { GetStudentCoursesInput } from "./student-courses.schema"

// Course Draft (Silent Draft, Hybrid Auto-save)
export {
  InitCourseDraftSchema,
  PublishCourseSchema,
  UpdateCourseDraftSchema,
} from "./course-draft.schema"
export type {
  CourseDraftMetadataType,
  InitCourseDraftInput,
  PublishCourseInput,
  UpdateCourseDraftInput,
} from "./course-draft.schema"

// Module (Atomic Operations)
export {
  CreateModuleSchema,
  DeleteModuleSchema,
  ReorderModulesSchema,
  UpdateModuleSchema,
} from "./module.schema"
export type {
  CreateModuleInput,
  DeleteModuleInput,
  ReorderModulesInput,
  UpdateModuleInput,
} from "./module.schema"

// Lesson (Atomic Operations)
export {
  CreateLessonSchema,
  DeleteLessonSchema,
  ReorderLessonsSchema,
  UpdateLessonSchema,
} from "./lesson.schema"
export type {
  CreateLessonInput,
  DeleteLessonInput,
  ReorderLessonsInput,
  UpdateLessonInput,
} from "./lesson.schema"

// Assignment
export * from "./assignment.schema"
