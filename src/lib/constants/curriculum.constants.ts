// Curriculum UI Labels
export const CURRICULUM_LABELS = {
  // Tab
  TAB_TITLE: "Cấu Trúc Nội Dung",
  TAB_DESCRIPTION: "Tổ chức chương trình học bằng cách thêm mô-đun và bài học.",

  // Module
  MODULE_PREFIX: "MODULE",
  ADD_MODULE: "Thêm Mô-đun",
  ADD_FIRST_MODULE: "Thêm Mô-đun Đầu Tiên",
  EMPTY_LESSONS: "Chưa có bài học nào trong mô-đun này",

  // Empty state
  EMPTY_TITLE: "Bắt Đầu Xây Dựng Chương Trình Học",
  EMPTY_DESCRIPTION: "Nhập tiêu đề khóa học trước, sau đó bạn có thể thêm mô-đun và bài học.",

  // Loading
  CREATING: "Đang tạo...",

  // Duration
  DURATION_UNIT: "phút",
} as const

export const LESSON_FORM_LABELS = {
  PREVIEW: {
    SHOW: "Xem preview",
    HIDE: "Ẩn preview",
    TITLE: "Preview",
  },
  HEADER: {
    CREATE_TITLE: "Tạo Bài Học Mới",
    EDIT_TITLE: "Chỉnh Sửa Bài Học",
    CREATE_DESCRIPTION: "Thiết kế nội dung bài học cho khóa học của bạn",
    EDIT_DESCRIPTION: "Cập nhật thông tin bài học",
  },
  ACTIONS: {
    CANCEL: "Hủy",
    CREATE: "Tạo bài học",
    SAVE: "Lưu thay đổi",
  },
} as const

// Form Mode
export const FORM_MODE = {
  CREATE: "create",
  EDIT: "edit",
} as const

export type FormMode = (typeof FORM_MODE)[keyof typeof FORM_MODE]
