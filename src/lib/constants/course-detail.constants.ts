import { Award, Settings, Users } from "lucide-react"

// COURSE DETAIL
export const COURSE_DETAIL_TABS = {
  CONTENT: { value: "content", label: "Nội dung" },
  DISCUSSION: { value: "discussion", label: "Thảo luận Q&A" },
  INFO: { value: "info", label: "Tổng quan" },
} as const

export const COURSE_DETAIL_ACTIONS = {
  STUDENTS: { label: "Sinh viên", icon: Users },
  GRADEBOOK: { label: "Sổ điểm", icon: Award },
  EDIT: { label: "Chỉnh sửa", icon: Settings },
} as const

export const COURSE_DETAIL_LABELS = {
  CURRICULUM_TITLE: "Chương trình học",
  MODULE_PREFIX: "Mô-đun",
  NEED_HELP_TITLE: "Cần trợ giúp?",
  NEED_HELP_DESC: "Bị mắc kẹt ở bài học này? Kiểm tra phần Q&A để xem những người khác đã hỏi gì.",
  VIEW_DISCUSSION: "Xem thảo luận",
  CLICK_TO_PLAY: "Nhấn để phát bài học",
  TEXT_READY: "Tài liệu đọc đã sẵn sàng",
  QUIZ_READY: "Bài kiểm tra đã sẵn sàng",
  ASSIGNMENT_READY: "Bài tập đã sẵn sàng",
  MARK_COMPLETE: "Đánh dấu hoàn thành",
  ALREADY_COMPLETED: "Đã hoàn thành",
} as const

// Lesson Type Content Labels (for LessonContentRenderer)
export const LESSON_TYPE_CONTENT_LABELS = {
  VIDEO: "Nhấn để phát bài học",
  TEXT: "Tài liệu đọc đã sẵn sàng",
  QUIZ: "Bài kiểm tra đã sẵn sàng",
  ASSIGNMENT: "Bài tập đã sẵn sàng",
} as const

// COURSE OVERVIEW (Info tab)
export const COURSE_OVERVIEW_LABELS = {
  CARD_TITLE: "Thông tin khóa học",
  INSTRUCTOR: "Giảng viên",
  LESSONS: "Bài học",
  ENROLLED: "Đã đăng ký",
  ENROLLED_SUFFIX: "học viên",
  LAST_UPDATED: "Cập nhật lần cuối",
  ABOUT_COURSE: "Về khóa học này",
} as const

// Course Status Actions Visibility
export const COURSE_STATUS_ACTIONS = {
  DRAFT: { showStudents: false, showGradebook: false, showEdit: true },
  PUBLISHED: { showStudents: true, showGradebook: true, showEdit: true },
  ARCHIVED: { showStudents: true, showGradebook: true, showEdit: false },
} as const
