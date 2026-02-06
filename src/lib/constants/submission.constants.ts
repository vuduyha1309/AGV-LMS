export const SUBMISSION_ERROR_MESSAGES = {
  NOT_AUTHENTICATED: "Not authenticated",
  ASSIGNMENT_NOT_LINKED_TO_LESSON: "Assignment must be linked to a lesson",
  ERROR_FETCHING_ASSIGNMENT_DETAIL: "Error fetching student assignment detail",
  ASSIGNMENT_NOT_FOUND: "Assignment not found",
  ERROR_INITIALIZING_SUBMISSION: "Error initializing submission",
  FAILED_TO_INITIALIZE_SUBMISSION: "Failed to initialize submission",
  UNAUTHORIZED: "Unauthorized",
  FAILED_TO_UPLOAD_FILE: "Failed to upload submission file",
  FAILED_TO_GENERATE_PRESIGNED_URL: "Failed to generate presigned URL",
  PRESIGNED_URL_KEY_REQUIRED: "objectKey is required",
  FAILED_TO_AUTOSAVE_ANSWERS: "Failed to autosave answers",
  ERROR_IN_AUTO_SUBMIT: "Error in auto-submitting assignment",
  NO_EXPIRED_SUBMISSIONS: "No expired submissions found",
  CRON_API_KEY_NOT_CONFIGURED: "CRON_API_KEY is not configured in environment",
} as const

export const SUBMISSION_VALIDATION_MESSAGES = {
  ASSIGNMENT_ID_REQUIRED: "Assignment ID is required",
  REQUIRED_FILE_MISSING: "Vui lòng tải lên tất cả các tệp bắt buộc trước khi nộp bài.",
} as const

export const SUBMISSION_MESSAGES = {
  SUCCESS: "Nộp bài thành công!",
  FAILURE: "Nộp bài thất bại. Vui lòng thử lại.",
} as const
