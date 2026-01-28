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

  // Add Lesson
  ADD_LESSON: "Thêm bài học",
} as const

export const LESSON_FORM_LABELS = {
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
  MARKDOWN: {
    EDIT: "Soạn thảo",
    PREVIEW: "Xem trước",
    PLACEHOLDER: "Nhập nội dung bài học (có thể dùng Markdown)",
  },
  FIELDS: {
    TITLE_LABEL: "Tiêu đề bài học *",
    TITLE_PLACEHOLDER: "Nhập tiêu đề bài học",
    TYPE_LABEL: "Loại bài học",
    VIDEO_LABEL: "Video *",
    CONTENT_LABEL: "Nội dung bài học *",
    ASSIGNMENT_LABEL: "Chọn bài tập *",
    ASSIGNMENT_PLACEHOLDER: "Chọn từ thư viện",
    ASSIGNMENT_EMPTY: "Không có bài tập nào",
    DURATION_LABEL: "Thời lượng",
  },
} as const
