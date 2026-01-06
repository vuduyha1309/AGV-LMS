import { TripleCircleIcon } from "@/app/components/ui/triple-circle-icon"
import { FilterStatus } from "@/lib/types/course"
import { AssignmentType, CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import {
  ArrowLeft,
  Bell,
  BookOpen,
  Calendar,
  ChevronLeft,
  Clipboard,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Filter,
  HelpCircle,
  LayoutDashboard,
  LucideIcon,
  Plus,
  Save,
  Search,
  Settings,
  SquarePen,
  Upload,
  Users,
  Video,
  X,
} from "lucide-react"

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

export const SEARCH_FILTER_ICONS = {
  SEARCH: Search,
  FILTER: Filter,
}

export const ASSIGNMENT_TABLE_ICONS = {
  FILE_TEXT: FileText,
  CALENDAR: Calendar,
  USERS: Users,
}

export const FORM_HEADER_ICONS = {
  CHEVRON_LEFT: ChevronLeft,
  ARROW_LEFT: ArrowLeft,
}

export const ASSIGNMENT_PAGE_ICONS = {
  PLUS: Plus,
  SAVE: Save,
  FILE_TEXT: FileText,
  CALENDAR: Calendar,
  CLOCK: Clock,
  CLIPBOARD: Clipboard,
  SETTINGS: Settings,
  UPLOAD: Upload,
  TRIPLE_CIRCLE: TripleCircleIcon,
  EYE: Eye,
  EYE_OFF: EyeOff,
  X: X,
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
  PENDING: "PENDING",
  UNDER_REVIEW: "UNDER_REVIEW",
}

export const SIDEBAR_ITEMS = {
  platform: [
    { title: "Bảng điều khiển", url: "/dashboard", icon: LayoutDashboard },
    {
      title: "Khóa học",
      icon: BookOpen,
      items: [
        { title: "Tất cả khóa học", url: "/teacher/courses" },
        { title: "Tạo mới", url: "/teacher/courses/create" },
      ],
    },
    { title: "Sinh viên", url: "/dashboard/students", icon: Users, badge: "Mới" },
    { title: "Bài tập", url: "/dashboard/assignments", icon: FileText, badge: "12" },
    { title: "Lịch trình", url: "/dashboard/schedule", icon: Calendar },
  ],
  system: [
    { title: "Thông báo", url: "/dashboard/notifications", icon: Bell, badge: "3" },
    { title: "Cài đặt", url: "/dashboard/settings", icon: Settings },
  ],
}

export const SETTINGS_CONFIG = {
  duration: {
    label: "THỜI LƯỢNG",
    placeholder: "ví dụ: 4 tuần, 20 giờ",
  },
  maxStudents: {
    label: "SỐ SINH VIÊN TỐI ĐA",
    placeholder: "100",
  },
  price: {
    label: "GIÁ (USD)",
    placeholder: "0",
  },
  imageUrl: {
    label: "URL HÌNH THU NHỎ",
    placeholder: "https://picsum.photos/400/225",
  },
  autoEnroll: {
    label: "Tự động đăng ký",
    desc: "Cho phép sinh viên đăng ký tự động.",
  },
  prerequisites: {
    label: "Logic tiên quyết",
    desc: "Yêu cầu hoàn thành khóa học trước đó.",
  },
}
