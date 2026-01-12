import { Download, Funnel, TrendingUp } from "lucide-react"

// Page labels
export const GRADEBOOK_LABELS = {
  PAGE_TITLE: "Sổ điểm",
  PAGE_SUBTITLE: (courseName: string) => `Quản lý điểm cho ${courseName}`,
  EXPORT_BTN: "Xuất",
  FILTER_BTN: "Lọc",
  VIEW_DETAIL_BTN: "Xem chi tiết",
  SEARCH_PLACEHOLDER: "Tìm kiếm bài tập...",
  EMPTY_MESSAGE: "Chưa có bài tập nào trong khóa học này.",
  NOT_FOUND_MESSAGE: (term: string) => `Không tìm thấy kết quả cho "${term}".`,
} as const

// Table headers
export const GRADEBOOK_TABLE_HEADERS = {
  ASSIGNMENT: "Bài tập",
  DURATION: "Thời gian làm",
  SUBMISSIONS: "Bài nộp",
  AVG_SCORE: "Điểm TB lớp",
  STATUS: "Trạng thái",
  ACTIONS: "Thao tác",
} as const

// Stats cards
export const GRADEBOOK_STATS = {
  TOTAL_ASSIGNMENTS: {
    label: "Tổng bài tập",
    key: "totalAssignments",
  },
  TOTAL_SUBMISSIONS: {
    label: "Bài nộp",
    key: "totalSubmissions",
  },
  PENDING_REVIEW: {
    label: "Chờ xét duyệt",
    key: "pendingReview",
  },
  AVG_SCORE: {
    label: "Điểm trung bình lớp",
    key: "avgScore",
    icon: TrendingUp,
  },
} as const

// Icons
export const GRADEBOOK_ICONS = {
  EXPORT: Download,
  FILTER: Funnel,
  TRENDING: TrendingUp,
} as const

// Assignment status labels
export const ASSIGNMENT_STATUS_LABELS = {
  DRAFT: "Bản nháp",
  PUBLISHED: "Đã xuất bản",
} as const
export const DEFAULT_STATS = {
  totalAssignments: 0,
  totalSubmissions: 0,
  pendingReview: 0,
  avgScore: null,
}
