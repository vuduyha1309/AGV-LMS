import { CategoryType, CourseLevel, CourseStatus, LessonType } from "@prisma/client"
import {
  Bell,
  BookOpen,
  Calendar,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LucideIcon,
  Settings,
  SquarePen,
  Users,
  Video,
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

// 2. MENU CỦA SINH VIÊN (Trỏ về /student)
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
