// ROUTES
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
