export const NOTIFICATION_MESSAGES = {
  DISCUSSION_REPLY_TITLE: "Có người trả lời bình luận của bạn",
  DISCUSSION_REPLY_MESSAGE: (replierName: string) =>
    `${replierName} đã trả lời bình luận của bạn trong thảo luận.`,
  AUTHOR_UNKNOWN: "Người dùng",

  // Enrollment notifications
  ENROLLMENT_TITLE: "Bạn đã được đăng ký vào khóa học mới",
  ENROLLMENT_MESSAGE: (courseName: string) =>
    `Bạn đã được đăng ký vào khóa học "${courseName}". Hãy bắt đầu học ngay!`,

  // Course update notifications
  COURSE_UPDATE_TITLE: "Khóa học đã được cập nhật",
  COURSE_UPDATE_MESSAGE: (courseName: string) =>
    `Khóa học "${courseName}" đã được cập nhật. Hãy kiểm tra nội dung mới!`,
} as const

export const NOTIFICATION_PAGE_LABELS = {
  PAGE_TITLE: "Thông báo",
  PAGE_DESCRIPTION: "Cập nhật các hoạt động khóa học và cập nhật hệ thống.",
  MARK_ALL_READ: "Đánh dấu đã đọc",
  MARK_ALL_READ_SUCCESS: "Đã đánh dấu tất cả là đã đọc",
  MARK_ALL_READ_ERROR: "Không thể đánh dấu tất cả là đã đọc",
  VIEW_DETAILS: "Xem chi tiết",
  BACK: "← Quay lại thông báo",
  EMPTY: "Không có thông báo nào",
  DETAIL: {
    TITLE: "Chi tiết thông báo",
    NOTIFICATION_ID: "Mã thông báo:",
    TIME: "Thời gian:",
    COURSE: "Khóa học:",
    SENDER: "Người gửi:",
    STATUS: "Trạng thái:",
    STATUS_READ: "Đã đọc",
    STATUS_UNREAD: "Chưa đọc",
    MESSAGE: "Nội dung:",
    VIEW_COURSE: "Xem khóa học",
    VIEW_SUBMISSION: "Xem bài nộp",
    VIEW_LINK: "Xem chi tiết",
  },
  PAGINATION_INFO: (page: number, totalPages: number, totalCount: number) =>
    `Trang ${page} / ${totalPages} (Tổng ${totalCount} thông báo)`,
} as const

export const NOTIFICATION_TIME_LABELS = {
  HOURS_AGO: (hours: number) => `${hours} giờ trước`,
  DAYS_AGO: (days: number) => `${days} ngày trước`,
  MINUTES_AGO: (minutes: number) => `${minutes} phút trước`,
  JUST_NOW: "Vừa xong",
} as const

// Icon and color config by notification type
export const NOTIFICATION_TYPE_CONFIG = {
  ASSIGNMENT_GRADED: { icon: "CircleCheckBig", color: "completed" },
  COURSE_UPDATE: { icon: "Info", color: "info" },
  DISCUSSION_REPLY: { icon: "MessageCircle", color: "info" },
  ASSIGNMENT_DEADLINE: { icon: "Clock", color: "warning" },
  NEW_ENROLLMENT: { icon: "UserPlus", color: "info" },
  ASSIGNMENT_SUBMITTED: { icon: "FileCheck", color: "completed" },
  SYSTEM: { icon: "TriangleAlert", color: "warning" },
} as const

// Icon name to color class mapping
export const NOTIFICATION_COLOR_MAP = {
  completed: "text-completed",
  info: "text-info",
  warning: "text-warning",
} as const

// Enrollment email labels
export const ENROLLMENT_EMAIL = {
  SUBJECT: "Bạn đã được thêm vào khóa học mới",
  TITLE: "Chào mừng bạn đến với khóa học!",
  GREETING: (name: string) => `Xin chào ${name},`,
  BODY: (teacherName: string, courseName: string) =>
    `Giáo viên ${teacherName} đã thêm bạn vào khóa học "${courseName}".`,
  COURSE_INFO: "Thông tin khóa học:",
  CTA_TEXT: "Xem khóa học ngay",
  FOOTER: "Chúc bạn học tập hiệu quả!",
  IGNORE_NOTE: "Nếu bạn không yêu cầu tham gia khóa học này, vui lòng liên hệ giáo viên.",
} as const
