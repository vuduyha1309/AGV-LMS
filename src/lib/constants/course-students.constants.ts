import { Shield, UserCheck } from "lucide-react"

// Status labels and logic
export const ENROLLMENT_STATUS = {
  ACTIVE_ONLY: {
    value: "active_only",
    label: "Hoạt động",
    // progress == 0
  },

  COMPLETED: {
    value: "completed",
    label: "Đã hoàn thành",
    // completedAt != null
  },
} as const

export type EnrollmentStatusType =
  (typeof ENROLLMENT_STATUS)[keyof typeof ENROLLMENT_STATUS]["value"]

// Page labels
export const COURSE_STUDENTS_LABELS = {
  PAGE_TITLE: "Danh sách khóa học",
  PAGE_SUBTITLE_TEMPLATE: (count: number) => `Quản lý ${count} sinh viên đã đăng ký trong`,
  ADD_STUDENT_BTN: "Đăng ký sinh viên",
  SEARCH_PLACEHOLDER: "Tìm kiếm sinh viên theo tên hoặc email...",
  EMPTY_MESSAGE: "Chưa có sinh viên nào đăng ký khóa học này.",
  NOT_FOUND_MESSAGE: "Không tìm thấy sinh viên",
} as const

// Table headers
export const COURSE_STUDENTS_TABLE_HEADERS = {
  STUDENT: "Sinh viên",
  JOIN_DATE: "Ngày tham gia",
  PROGRESS: "Tiến độ khóa học",
  STATUS: "Trạng thái",
  // ACTIONS: "Thao tác",
} as const

// Stats cards
export const COURSE_STUDENTS_STATS = {
  ACTIVE: {
    label: "Hoạt động",
    sublabel: "Đang học",
    icon: UserCheck,
    bgClass: "bg-primary/5",
    iconBgClass: "bg-primary/10",
    iconClass: "text-primary",
  },
  COMPLETED: {
    label: "Đã hoàn thành",
    sublabel: "Đã hoàn thành chương trình",
    icon: Shield,
    bgClass: "bg-completed/5",
    iconBgClass: "bg-completed/10",
    iconClass: "text-completed",
  },
} as const

// Add Student Modal
export const ADD_STUDENT_MODAL = {
  TITLE: "Đăng ký sinh viên vào khóa học",
  SEARCH_PLACEHOLDER: "Tìm kiếm theo tên, email hoặc mã sinh viên...",
  CANCEL_BTN: "Hủy",
  SUBMIT_BTN: (count: number) => `Đăng ký (${count})`,
  REMAINING_SLOTS: (count: number | string) => `Còn lại: ${count} slot`,
  UNLIMITED: "Không giới hạn",
  EXCEED_LIMIT: (count: number) => `Vượt quá ${count} slot`,
  EMPTY_MESSAGE: "Không tìm thấy sinh viên nào.",
  ALL_ENROLLED_MESSAGE: "Tất cả sinh viên đã được đăng ký vào khóa học này.",
  SUCCESS_MESSAGE: (count: number) => `Đã đăng ký ${count} sinh viên thành công!`,
  ERROR_MESSAGE: "Có lỗi xảy ra khi đăng ký sinh viên.",
} as const
