import { SUBMISSION_STATUS } from "@/lib/constants"
import { FilterStatus, StudentCourseFilterStatus } from "@/lib/types/course.types"
import { AssignmentType, CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import { FileText, LucideIcon, SquarePen, Video } from "lucide-react"
import { SaveStatus } from "src/lib/types/autosave.types"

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
  TEXT: { label: "Văn bản", icon: FileText },
  ASSIGNMENT: { label: "Bài tập", icon: SquarePen },
}

export const ASSIGNMENT_TYPE_OPTIONS: Record<AssignmentType, string> = {
  FILL_IN_BLANK: "Nhập câu trả lời",
  QUIZ: "Trắc nghiệm",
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
export const QUIZ_TYPES = [{ value: "single-choice", label: "Một lựa chọn" }]

export const QUESTION_TYPE = {
  SINGLE_CHOICE: "single-choice",
  FILL_BLANK: "fill-blank",
} as const

export const CREATE_ASSIGNMENT_TABS = {
  QUESTION: "questions",
  INSTRUCTIONS: "instructions",
  RUBRIC: "rubric",
  ATTACHMENTS: "attachments",
}
export const CREATE_ASSIGNMENT_TABS_ARRAY = [
  { id: CREATE_ASSIGNMENT_TABS.QUESTION, label: "Questions" },
  { id: CREATE_ASSIGNMENT_TABS.INSTRUCTIONS, label: "Instructions" },
  { id: CREATE_ASSIGNMENT_TABS.RUBRIC, label: "Rubric" },
  { id: CREATE_ASSIGNMENT_TABS.ATTACHMENTS, label: "Attachments" },
]

// Filter Options
export const STUDENT_COURSE_FILTER_OPTIONS: Record<StudentCourseFilterStatus, string> = {
  ALL: "Tất cả trạng thái",
  IN_PROGRESS: "Đang học",
  COMPLETED: "Hoàn thành",
} as const
export const ASSIGNMENT_TABS = [
  { id: "all", label: `Tất cả` },
  { id: ASSIGNMENT_STATUS.DRAFT, label: `Bản nháp` },
  { id: ASSIGNMENT_STATUS.PUBLISHED, label: `Công khai` },
]
export const SAVE_STATUS_OPTIONS: Record<SaveStatus, string> = {
  idle: "idle",
  saving: "saving",
  saved: "saved",
  error: "error",
}

export const TIMEZONE_OPTIONS: Record<Timezone, string> = {
  ASIA_HO_CHI_MINH: "Ho Chi Minh (GMT+7)",
  ASIA_SINGAPORE: "Singapore (GMT+8)",
  EUROPE_LONDON: "London (GMT+0)",
}

export const LANGUAGE_OPTIONS: Record<Language, string> = {
  EN: "English",
  VI: "Tiếng Việt",
}
