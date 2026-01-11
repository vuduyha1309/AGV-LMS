import { FilterStatus, StudentCourseFilterStatus } from "@/lib/types/course"
import { AssignmentType, CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import { FileText, HelpCircle, LucideIcon, SquarePen, Video } from "lucide-react"

export const CATEGORY_OPTIONS: Record<CategoryType, string> = {
  PROGRAMMING: "Lập Trình",
  DESIGN: "Thiết Kế",
  BUSINESS: "Kinh Doanh",
  MARKETING: "Marketing",
  DATA_SCIENCE: "Khoa Học Dữ Liệu",
  OTHER: "Khác",
}

export const LEVEL_OPTIONS: Record<CourseLevel, string> = {
  BEGINNER: "Cơ Bản",
  INTERMEDIATE: "Trung Cấp",
  ADVANCED: "Nâng Cao",
}

export const STATUS_OPTIONS: Record<CourseStatus, string> = {
  DRAFT: "Bản nháp (Riêng tư)",
  PUBLISHED: "Đã xuất bản (Công khai)",
  ARCHIVED: "Đã lưu trữ (Ẩn)",
}

export const LESSON_TYPE_OPTIONS: Record<LessonType, { label: string; icon: LucideIcon }> = {
  VIDEO: { label: "Video", icon: Video },
  TEXT: { label: "Text", icon: FileText },
  QUIZ: { label: "Quiz", icon: HelpCircle },
  ASSIGNMENT: { label: "Bài tập", icon: SquarePen },
}

export const ASSIGNMENT_TYPE_OPTIONS: Record<AssignmentType, string> = {
  ESSAY: "Bài viết",
  MULTIPLE_CHOICE: "Trắc nghiệm",
}

export const COURSE_STATUS: Record<CourseStatus, string> = {
  DRAFT: "Bản nháp",
  PUBLISHED: "Đã xuất bản",
  ARCHIVED: "Đã lưu trữ",
}

export const COURSE_FILTER_OPTIONS: Record<FilterStatus, string> = {
  ALL: "Tất cả",
  PUBLISHED: "Đã xuất bản",
  DRAFT: "Bản nháp",
  ARCHIVED: "Đã lưu trữ",
}

export const ASSIGNMENT_STATUS = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
}

// Filter Options
export const STUDENT_COURSE_FILTER_OPTIONS: Record<StudentCourseFilterStatus, string> = {
  ALL: "Tất cả trạng thái",
  IN_PROGRESS: "Đang học",
  COMPLETED: "Hoàn thành",
} as const
