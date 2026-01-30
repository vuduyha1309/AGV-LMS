// ROUTES
import { UserRole } from "@prisma/client"

export const TEACHER_ROUTES = {
  COURSES: {
    LIST: "/teacher/courses",
    CREATE: "/teacher/courses/create",
    CREATE_WITH_DRAFT: (draftId: string) => `/teacher/courses/create?draftId=${draftId}`,
    EDIT: (id: string) => `/teacher/courses/${id}/edit`,
    VIEW: (id: string) => `/teacher/courses/${id}`,
    STUDENTS: (id: string) => `/teacher/courses/${id}/students`,
    GRADEBOOK: (id: string) => `/teacher/courses/${id}/gradebook`,
    DISCUSSION: (courseId: string, discussionId: string) =>
      `/teacher/courses/${courseId}/discussions/${discussionId}`,
  },
  LESSONS: {
    VIEW: (courseId: string, lessonId: string) =>
      `/teacher/courses/${courseId}/lessons/${lessonId}/view`,
  },
  DASHBOARD: "/teacher/dashboard",
  ASSIGNMENT: {
    CREATE: "/teacher/assignments/create",
    VIEW: (assignmentId: string) => `/teacher/assignments/${assignmentId}`,
    EDIT: (assignmentId: string) => `/teacher/assignments/${assignmentId}/edit`,

    SUBMISSION: {
      GRADE: (assignmentId: string, submissionId: string) =>
        `/teacher/assignments/${assignmentId}/submissions/${submissionId}`,
    },
  },
} as const

export const STUDENT_ROUTES = {
  COURSES: {
    LIST: "/student/courses",
    VIEW: (id: string) => `/student/courses/${id}`,
    LEARN: (id: string) => `/student/courses/${id}/learn`,
    DISCUSSION: (courseId: string, discussionId: string) =>
      `/student/courses/${courseId}/discussions/${discussionId}`,
  },
  LESSONS: {
    VIEW: (courseId: string, lessonId: string) =>
      `/student/courses/${courseId}/lessons/${lessonId}/view`,
  },
  DASHBOARD: "/student/dashboard",
  ASSIGNMENT: {
    VIEW: (assignmentId: string) => `/student/assignments/${assignmentId}`,
    DO: (assignmentId: string, lessonId: string) =>
      `/student/assignments/${assignmentId}?lessonId=${lessonId}`,
  },
} as const

export const AUTH_ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
} as const

export const ROLE_ROUTES = {
  TEACHER: "/teacher",
  STUDENT: "/student",
  TEACHER_SIDEBAR_ITEMS: "/teacher/dashboard",
  STUDENT_SIDEBAR_ITEMS: "/student/dashboard",
  TEACHER_NOTIFICATIONS: "/teacher/notifications",
  STUDENT_NOTIFICATIONS: "/student/notifications",
} as const

type DiscussionRouteFunction = (courseId: string, discussionId: string) => string
type CourseRouteFunction = (id: string) => string
type LessonRouteFunction = (courseId: string, lessonId: string) => string

export const ROLE_DISCUSSION_ROUTES: Partial<Record<UserRole, DiscussionRouteFunction>> = {
  [UserRole.TEACHER]: TEACHER_ROUTES.COURSES.DISCUSSION,
  [UserRole.STUDENT]: STUDENT_ROUTES.COURSES.DISCUSSION,
}

export const ROLE_COURSE_VIEW_ROUTES: Partial<Record<UserRole, CourseRouteFunction>> = {
  [UserRole.TEACHER]: TEACHER_ROUTES.COURSES.VIEW,
  [UserRole.STUDENT]: STUDENT_ROUTES.COURSES.VIEW,
}

export const ROLE_LESSON_VIEW_ROUTES: Partial<Record<UserRole, LessonRouteFunction>> = {
  [UserRole.TEACHER]: TEACHER_ROUTES.LESSONS.VIEW,
  [UserRole.STUDENT]: STUDENT_ROUTES.LESSONS.VIEW,
}
