// DEFAULT CONSTANTS
export const ARRAY_LENGTH = {
  EMPTY: 0,
  HAS_ITEMS: 0,
  LOADING: 3,
} as const

export const POSITION = {
  FIRST_INDEX: 0,
  START_POSITION: 1,
} as const

export const DEFAULT_VALUES = {
  MAX_STUDENTS: 100,
  PRICE: 0,
  MIN_DURATION: 0,
  MIN_SCORE: 0,
  IS_PUBLISHED: false,
} as const

export const SUBMISSION_STATUS: Record<string, string> = {
  GRADED: "Graded",
  SUBMITTED: "Submitted",
  PENDING: "Pending",
  LATE: "Late",
}
