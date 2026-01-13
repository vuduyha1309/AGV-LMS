// Progress Lock Messages
export const PROGRESS_MESSAGES = {
  LESSON_LOCKED: "Hoàn thành bài học trước để mở khóa",
  MODULE_LOCKED: "Hoàn thành module trước để tiếp tục",
  FIRST_LESSON_UNLOCKED: "Bài đầu tiên - luôn mở khóa",
  COMPLETE_PREVIOUS: "Vui lòng hoàn thành",
  TO_UNLOCK: "để mở khóa bài này",
} as const

// Lock Reasons
export const LOCK_REASONS = {
  PREVIOUS_LESSON_INCOMPLETE: "PREVIOUS_LESSON_INCOMPLETE",
  PREVIOUS_MODULE_INCOMPLETE: "PREVIOUS_MODULE_INCOMPLETE",
  NOT_ENROLLED: "NOT_ENROLLED",
} as const

export type LockReason = (typeof LOCK_REASONS)[keyof typeof LOCK_REASONS]
