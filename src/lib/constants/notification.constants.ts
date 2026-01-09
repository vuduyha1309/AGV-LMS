export const NOTIFICATION_MESSAGES = {
  DISCUSSION_REPLY_TITLE: "Có người trả lời bình luận của bạn",
  DISCUSSION_REPLY_MESSAGE: (replierName: string) =>
    `${replierName} đã trả lời bình luận của bạn trong thảo luận.`,
  AUTHOR_UNKNOWN: "Người dùng",
} as const
