export const GRADING_ERROR_MESSAGES = {
  INVALID_SCORE: "Điểm số phải nằm trong khoảng 0-{maxScore}",
  SCORE_REQUIRED: "Vui lòng nhập điểm số hợp lệ",
  SAVE_FAILED: "Lỗi khi lưu điểm",
  LESSON_NOT_FOUND: "Không tìm thấy bài học",
  SUBMISSION_NOT_FOUND: "Không tìm thấy bài nộp",
  NOT_AUTHORIZED: "Bạn không có quyền thực hiện hành động này",
} as const

export const GRADING_SUCCESS_MESSAGES = {
  SAVE_SUCCESS: "Lưu kết quả thành công!",
} as const

export const GRADING_NOTIFICATIONS = {
  GRADED_TITLE: "Bài tập được chấm điểm",
  GRADED_MESSAGE: (assignmentTitle: string, score: number) =>
    `Bài tập "${assignmentTitle}" của bạn đã được chấm điểm: ${score}/100`,
} as const

export const SUBMISSION_NOTIFICATIONS = {
  SUBMITTED_TITLE: (studentName: string) => `${studentName} đã nộp bài tập`,
  SUBMITTED_MESSAGE: (studentName: string, assignmentTitle: string) =>
    `${studentName} đã nộp bài tập "${assignmentTitle}"`,
} as const
