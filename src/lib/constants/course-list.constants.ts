import { StatusConfig } from "@/app/components/shared/component/StatusBadge"
import { CourseStatus, SubmissionStatus } from "@prisma/client"

export const COURSE_LIST_HEADERS = {
  TITLE: "Nội dung khóa học",
  DESCRIPTION: "Tạo, quản lý và xuất bản nội dung giáo dục",
  CREATE: "Tạo khóa học mới",
} as const

export const COURSE_LIST_LABELS = {
  TABLE_HEAD_COURSE: "Nội dung khóa học",
  TABLE_HEAD_STATUS: "Trạng thái",
  TABLE_HEAD_ENROLLED: "Số người đăng ký",
  TABLE_HEAD_LESSONS: "Bài học",
  TABLE_HEAD_ACTIONS: "Thao tác",
  NO_COURSES_MESSAGE: "Chưa có khóa học nào. Hãy tạo khóa học đầu tiên!",
} as const

export const COURSE_STATUS_CONFIG: Record<CourseStatus, StatusConfig> = {
  PUBLISHED: { label: "Đã xuất bản", variant: "default" },
  DRAFT: { label: "Bản nháp", variant: "secondary" },
  ARCHIVED: { label: "Đã lưu trữ", variant: "outline" },
}

export const SUBMISSION_STATUS_CONFIG: Record<SubmissionStatus, StatusConfig> = {
  NOT_ASSIGNED: { label: "Chưa giao", variant: "outline" },
  NOT_SUBMITTED: { label: "Chưa nộp", variant: "secondary" },
  SUBMITTED: { label: "Đã nộp", variant: "default" },
  GRADED: { label: "Đã chấm", variant: "default" },
  LATE: { label: "Muộn", variant: "destructive" },
}
