// Auto-save Configuration
export const AUTOSAVE_CONFIG = {
  DEBOUNCE_MS: 3000, // 3 seconds debounce
  INTERVAL_MS: 30000, // 30 seconds interval
  MAX_DRAFTS_PER_USER: 10,
  DRAFT_EXPIRY_DAYS: 7,
} as const

// Silent Draft Configuration
export const SILENT_DRAFT_CONFIG = {
  DEFAULT_TITLE: "Khóa học chưa đặt tên",
} as const

// Save Status Types
export const SAVE_STATUS = {
  IDLE: "idle",
  SAVING: "saving",
  SAVED: "saved",
  ERROR: "error",
} as const

export type SaveStatusType = (typeof SAVE_STATUS)[keyof typeof SAVE_STATUS]

// Auto-save Messages
export const AUTOSAVE_MESSAGES = {
  SAVING: "Đang lưu...",
  SAVED: "Đã lưu tự động",
  ERROR: "Lỗi lưu tự động",
  RESTORED: "Đã khôi phục bản nháp",
  RESTORE_PROMPT: "Bạn có bản nháp chưa lưu. Khôi phục?",
  SAVED_AT: (time: string) => `Đã lưu lúc ${time}`,
} as const

// Draft metadata structure
export interface CourseDraftMetadata {
  intendedStatus: string
  formData: Record<string, unknown>
  savedAt: string
}

// URL Parameters for draft
export const DRAFT_URL_PARAMS = {
  DRAFT_ID: "draftId",
} as const
