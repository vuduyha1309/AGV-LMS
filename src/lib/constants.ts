import { TripleCircleIcon } from "@/app/components/ui/triple-circle-icon"
import { FilterStatus } from "@/lib/types/course"
import { AssignmentType, CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import {
  ArrowLeft,
  Award,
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
  Star,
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
  STAR: Star,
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

export const TEACHER_SIDEBAR_ITEMS = {
  platform: [
    { title: "Bảng điều khiển", url: "/teacher", icon: LayoutDashboard },
    {
      title: "Khóa học",
      icon: BookOpen,
      items: [
        { title: "Tất cả khóa học", url: "/teacher/courses" },
        { title: "Tạo mới", url: "/teacher/courses/create" },
      ],
    },
    { title: "Sinh viên", url: "/teacher/students", icon: Users, badge: "Mới" },
    { title: "Bài tập", url: "/teacher/assignments", icon: FileText, badge: "12" },
    { title: "Lịch trình", url: "/teacher/schedule", icon: Calendar },
  ],
  system: [
    { title: "Thông báo", url: "/teacher/notifications", icon: Bell, badge: "3" },
    { title: "Cài đặt", url: "/teacher/settings", icon: Settings },
  ],
}

// Alias để tương thích với code cũ/mới
export const SIDEBAR_ITEMS = TEACHER_SIDEBAR_ITEMS

export const STUDENT_SIDEBAR_ITEMS = {
  platform: [
    { title: "Bảng điều khiển", url: "/student", icon: LayoutDashboard },
    { title: "Khóa học của tôi", url: "/student/my-courses", icon: BookOpen },
    { title: "Bài tập", url: "/student/assignments", icon: FileText },
    { title: "Lịch trình", url: "/student/schedule", icon: Calendar },
  ],
  system: [
    { title: "Thông báo", url: "/student/notifications", icon: Bell },
    { title: "Cài đặt", url: "/student/settings", icon: Settings },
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

// ROUTES
export const TEACHER_ROUTES = {
  COURSES: {
    LIST: "/teacher/courses",
    CREATE: "/teacher/courses/create",
    EDIT: (id: string) => `/teacher/courses/${id}/edit`,
    VIEW: (id: string) => `/teacher/courses/${id}`,
  },
  DASHBOARD: "/teacher/dashboard",
} as const

export const STUDENT_ROUTES = {
  COURSES: {
    LIST: "/courses",
    VIEW: (id: string) => `/courses/${id}`,
    LEARN: (id: string) => `/courses/${id}/learn`,
  },
  DASHBOARD: "/dashboard",
} as const

export const AUTH_ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  FORGOT_PASSWORD: "/forgot-password",
} as const

// DEFAULT CONSTANTS
export const ARRAY_LENGTH = {
  EMPTY: 0,
  HAS_ITEMS: 0,
} as const

export const POSITION = {
  FIRST_INDEX: 0,
  START_POSITION: 1,
} as const

export const DEFAULT_VALUES = {
  MAX_STUDENTS: 100,
  PRICE: 0,
  IS_PUBLISHED: false,
} as const

// COURSE DETAIL
export const COURSE_DETAIL_TABS = {
  CONTENT: { value: "content", label: "Nội dung" },
  DISCUSSION: { value: "discussion", label: "Thảo luận Q&A" },
  INFO: { value: "info", label: "Tổng quan" },
} as const

export const COURSE_DETAIL_ACTIONS = {
  STUDENTS: { label: "Sinh viên", icon: Users },
  GRADEBOOK: { label: "Sổ điểm", icon: Award },
  EDIT: { label: "Chỉnh sửa", icon: Settings },
} as const

export const COURSE_DETAIL_LABELS = {
  CURRICULUM_TITLE: "Chương trình học",
  MODULE_PREFIX: "Mô-đun",
  NEED_HELP_TITLE: "Cần trợ giúp?",
  NEED_HELP_DESC: "Bị mắc kẹt ở bài học này? Kiểm tra phần Q&A để xem những người khác đã hỏi gì.",
  VIEW_DISCUSSION: "Xem thảo luận",
  CLICK_TO_PLAY: "Nhấn để phát bài học",
} as const

export const SUBMISSION_STATUS: Record<string, string> = {
  GRADED: "Graded",
  SUBMITTED: "Submitted",
  PENDING: "Pending",
  LATE: "Late",
}
