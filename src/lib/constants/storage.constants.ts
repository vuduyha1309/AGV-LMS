// Storage Buckets
export const STORAGE_BUCKETS = {
  PUBLIC_ASSETS: "public-assets", // Avatar, Course Thumbnails - Public ReadOnly
  PRIVATE_FILES: "private-files", // Assignments, Videos - Private (Presigned URL)
  ASSIGNMENT_FILES: "assignment-files", // Assignment submission files
} as const

// Upload Configuration
export const UPLOAD_CONFIG = {
  MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_VIDEO_SIZE: 500 * 1024 * 1024, // 500MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  ALLOWED_VIDEO_TYPES: ["video/mp4", "video/webm", "video/quicktime"],
} as const

// Storage Paths
export const STORAGE_PATHS = {
  COURSE_THUMBNAILS: "courses/thumbnails",
  USER_AVATARS: "users/avatars",
  LESSON_VIDEOS: "lessons/videos",
  ASSIGNMENTS: "assignments",
  SUBMISSIONS: "submissions",
} as const

// Upload Messages
export const UPLOAD_MESSAGES = {
  FILE_TOO_LARGE: "File quá lớn. Vui lòng chọn file nhỏ hơn.",
  INVALID_FILE_TYPE: "Loại file không được hỗ trợ.",
  UPLOAD_SUCCESS: "Upload thành công!",
  UPLOAD_ERROR: "Có lỗi xảy ra khi upload. Vui lòng thử lại.",
  UPLOADING: "Đang upload...",
  DROP_IMAGE_HERE: "Kéo thả ảnh vào đây",
  OR_CLICK_TO_SELECT: "hoặc click để chọn file",
  SELECT_IMAGE: "Chọn ảnh",
  REMOVE_IMAGE: "Xóa ảnh",
  // Video
  DROP_VIDEO_HERE: "Kéo thả video vào đây",
  SELECT_VIDEO: "Chọn video",
  REMOVE_VIDEO: "Xóa video",
  VIDEO_SIZE_HINT: "Tối đa 500MB",
  NOT_AVAILABLE: "Không hỗ trợ trình duyệt của bạn.",
  NO_VIDEO: "Chưa có video.",
} as const

// Video Input Mode
export const VIDEO_INPUT_MODE = {
  URL: "url",
  UPLOAD: "upload",
} as const

export type VideoInputMode = (typeof VIDEO_INPUT_MODE)[keyof typeof VIDEO_INPUT_MODE]

// Video Input Labels
export const VIDEO_INPUT_LABELS = {
  URL_TAB: "URL",
  UPLOAD_TAB: "Upload",
  URL_PLACEHOLDER: "https://youtube.com/watch?v=...",
} as const

// MinIO Configuration
export const MINIO_CONFIG = {
  ENDPOINT: process.env.MINIO_ENDPOINT || "localhost",
  PORT: parseInt(process.env.MINIO_API_PORT || "9000"),
  USE_SSL: process.env.MINIO_USE_SSL === "true",
  ACCESS_KEY: process.env.MINIO_ACCESS_KEY || "",
  SECRET_KEY: process.env.MINIO_SECRET_KEY || "",
} as const
