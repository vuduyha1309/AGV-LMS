export const SUBMISSION_ERROR_MESSAGES = {
  NOT_AUTHENTICATED: "Not authenticated",
  ASSIGNMENT_NOT_LINKED_TO_LESSON: "Assignment must be linked to a lesson",
  ERROR_FETCHING_ASSIGNMENT_DETAIL: "Error fetching student assignment detail",
  ASSIGNMENT_NOT_FOUND: "Assignment not found",
  ERROR_INITIALIZING_SUBMISSION: "Error initializing submission",
  FAILED_TO_INITIALIZE_SUBMISSION: "Failed to initialize submission",
} as const

export const SUBMISSION_VALIDATION_MESSAGES = {
  ASSIGNMENT_ID_REQUIRED: "Assignment ID is required",
} as const
