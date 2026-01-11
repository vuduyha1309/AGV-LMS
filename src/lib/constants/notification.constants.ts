export const NOTIFICATION_MESSAGES = {
  DISCUSSION_REPLY_TITLE: "Có người trả lời bình luận của bạn",
  DISCUSSION_REPLY_MESSAGE: (replierName: string) =>
    `${replierName} đã trả lời bình luận của bạn trong thảo luận.`,
  AUTHOR_UNKNOWN: "Người dùng",

  // Enrollment notifications
  ENROLLMENT_TITLE: "Bạn đã được đăng ký vào khóa học mới",
  ENROLLMENT_MESSAGE: (courseName: string) =>
    `Bạn đã được đăng ký vào khóa học "${courseName}". Hãy bắt đầu học ngay!`,
} as const
