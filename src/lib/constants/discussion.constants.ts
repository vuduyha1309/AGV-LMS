// Q&A DISCUSSION
export const DISCUSSION_LABELS = {
  HAVE_QUESTION: "Có câu hỏi?",
  PLACEHOLDER: "Tìm kiếm thảo luận hoặc bắt đầu chủ đề mới...",
  CREATE_TOPIC: "Tạo chủ đề",
  RECENT_DISCUSSIONS: "Thảo luận gần đây",
  JOIN_DISCUSSION: "Tham gia thảo luận",
  REPLY_COUNT: (count: number) => `${count} trả lời`,
  NO_DISCUSSIONS: "Chưa có thảo luận nào",
  NO_DISCUSSIONS_DESC: "Hãy là người đầu tiên bắt đầu cuộc thảo luận!",
  UNKNOWN_AUTHOR: "Người dùng ẩn danh",
} as const

// DISCUSSION THREAD (Detail Page)
export const DISCUSSION_THREAD_LABELS = {
  TITLE: "Discussion Thread",
  SUBTITLE: "Community support for this lesson",
  COMMUNITY_RESPONSES: "Community Responses",
  REPLY_PLACEHOLDER: "Write your response...",
  LIKES: (count: number) => `${count} Likes`,
  REPLIES: (count: number) => `${count} Replies`,
  REPLY_BADGE: "Reply",
  LIKE_ACTION: (count: number) => `Like (${count})`,
  REPORT_ACTION: "Report",
  NO_REPLIES: "Chưa có câu trả lời nào",
  NO_REPLIES_DESC: "Hãy là người đầu tiên trả lời!",
} as const
