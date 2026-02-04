export const SETTINGS_LABELS = {
  PAGE_TITLE: "Cài đặt",
  PAGE_DESCRIPTION: "Quản lý hồ sơ chuyên nghiệp và tùy chỉnh không gian làm việc của bạn.",
  TABS: {
    PROFILE: "Hồ sơ",
    SECURITY: "Bảo mật",
    NOTIFICATIONS: "Thông báo",
  },
  PROFILE: {
    FULL_NAME: "Họ và tên",
    EMAIL: "Địa chỉ email",
    BIO: "Tiểu sử chuyên nghiệp",
    BIO_PLACEHOLDER: "Viết một bản tóm tắt ngắn về nền tảng và chuyên môn của bạn...",
    TIMEZONE: "Múi giờ",
    LANGUAGE: "Ngôn ngữ ưa thích",
    SAVE_BUTTON: "Lưu thay đổi hồ sơ",
    SAVING: "Đang lưu...",
    SUCCESS: "Đã cập nhật hồ sơ thành công",
    ERROR: "Lỗi cập nhật hồ sơ",
  },
  SECURITY: {
    TITLE: "Bảo mật xác thực",
    DESCRIPTION: "Giữ tài khoản của bạn an toàn với mật khẩu mạnh.",
    CURRENT_PASSWORD: "Mật khẩu hiện tại",
    NEW_PASSWORD: "Mật khẩu mới",
    CONFIRM_PASSWORD: "Xác nhận mật khẩu mới",
    PASSWORD_PLACEHOLDER: "••••••••",
    TWO_FACTOR: {
      TITLE: "Xác thực hai yếu tố",
      DESCRIPTION: "Thêm một lớp bảo mật bổ sung cho tài khoản của bạn.",
      ENABLE: "Bật 2FA",
    },
    SAVE_BUTTON: "Cập nhật thông tin bảo mật",
    SAVING: "Đang cập nhật...",
    SUCCESS: "Đã cập nhật bảo mật thành công",
    ERROR: "Lỗi cập nhật bảo mật",
    PASSWORD_MISMATCH: "Mật khẩu không khớp",
    PASSWORD_TOO_SHORT: "Mật khẩu phải có ít nhất 8 ký tự",
    WRONG_CURRENT_PASSWORD: "Mật khẩu hiện tại không đúng",
  },
  NOTIFICATIONS: {
    TITLE: "Tùy chọn giao tiếp",
    DESCRIPTION: "Chọn cách bạn muốn được thông báo về các cập nhật.",
    ITEMS: {
      COURSE_UPDATES: {
        LABEL: "Thông báo khóa học",
        DESCRIPTION: "Nhận email về các cập nhật khóa học quan trọng.",
      },
      DISCUSSION_MENTIONS: {
        LABEL: "Nhắc đến trong thảo luận",
        DESCRIPTION: "Thông báo cho tôi khi ai đó trả lời bình luận của tôi.",
      },
      ASSIGNMENT_DEADLINES: {
        LABEL: "Hạn chót bài tập",
        DESCRIPTION: "Nhận lời nhắc 24h trước khi nộp bài kết thúc.",
      },
      NEW_ENROLLMENTS: {
        LABEL: "Sinh viên đăng ký mới",
        DESCRIPTION: "Thông báo khi có sinh viên mới tham gia khóa học của tôi.",
      },
    },
    SUCCESS: "Đã cập nhật cài đặt thông báo",
    ERROR: "Lỗi cập nhật cài đặt thông báo",
  },
  CARD: {
    TITLE: "Logistics Khóa Học",
    DESCRIPTION: "Cấu hình đăng ký, giá cả và cài đặt hoàn thành.",
  },
} as const

// Notification items config for rendering - derived from constants
export const NOTIFICATION_ITEMS = [
  // {
  //   key: "courseUpdates" as const,
  //   label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.COURSE_UPDATES.LABEL,
  //   description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.COURSE_UPDATES.DESCRIPTION,
  // },
  {
    key: "discussionReplies" as const,
    label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.DISCUSSION_MENTIONS.LABEL,
    description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.DISCUSSION_MENTIONS.DESCRIPTION,
  },
  // {
  //   key: "assignmentDeadlines" as const,
  //   label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.ASSIGNMENT_DEADLINES.LABEL,
  //   description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.ASSIGNMENT_DEADLINES.DESCRIPTION,
  // },
  // {
  //   key: "newEnrollments" as const,
  //   label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.NEW_ENROLLMENTS.LABEL,
  //   description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.NEW_ENROLLMENTS.DESCRIPTION,
  // },
] as const

// Student notification items - 3 items (không có newEnrollments)
export const STUDENT_NOTIFICATION_ITEMS = [
  {
    key: "courseUpdates" as const,
    label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.COURSE_UPDATES.LABEL,
    description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.COURSE_UPDATES.DESCRIPTION,
  },
  {
    key: "discussionReplies" as const,
    label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.DISCUSSION_MENTIONS.LABEL,
    description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.DISCUSSION_MENTIONS.DESCRIPTION,
  },
  // {
  //   key: "assignmentDeadlines" as const,
  //   label: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.ASSIGNMENT_DEADLINES.LABEL,
  //   description: SETTINGS_LABELS.NOTIFICATIONS.ITEMS.ASSIGNMENT_DEADLINES.DESCRIPTION,
  // },
] as const
