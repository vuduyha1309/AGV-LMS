import { NotificationPreferences } from "@/lib/hooks/settings"

// DEFAULT CONSTANTS
export const ARRAY_LENGTH = {
  EMPTY: 0,
  HAS_ITEMS: 0,
  LOADING: 3,
  COMPLETED: 100,
} as const

export const POSITION = {
  FIRST_INDEX: 0,
  START_POSITION: 1,
} as const

export const DEFAULT_VALUES = {
  MAX_STUDENTS: 100,
  PRICE: 0,
  MIN_DURATION: 0,
  MIN_ASSIGNMENT_SCORE: 1,
  IS_PUBLISHED: false,
  MAX_ASSIGNMENT_SCORE: 100,
} as const

export const ALL_VALUE = "ALL" as const

export const FORM_MODE = {
  CREATE: "create",
  EDIT: "edit",
} as const

export type FormMode = (typeof FORM_MODE)[keyof typeof FORM_MODE]

export const DEFAULT_PREFERENCES: NotificationPreferences = {
  courseUpdates: true,
  discussionReplies: true,
  assignmentDeadlines: true,
  newEnrollments: true,
}
export const SUBMISSION_STATUS: Record<string, string> = {
  GRADED: "Graded",
  SUBMITTED: "Submitted",
  PENDING: "Pending",
  LATE: "Late",
}
