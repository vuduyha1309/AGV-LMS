import { UserRole } from "@prisma/client"

// Breadcrumb Route Name Mapping
export const ROUTE_NAME_MAP: Record<string, string> = {
  dashboard: "Bảng điều khiển",
  teacher: "Giáo viên",
  student: "Học sinh",
  courses: "Khóa học",
  create: "Tạo",
  edit: "Chỉnh sửa",
  students: "Học sinh",
  settings: "Cài đặt",
  assignments: "Bài tập",
  assignment: "Bài tập",
  schedule: "Lịch học",
  notifications: "Thông báo",
  progress: "Tiến độ",
}

// Role prefixes to skip in breadcrumb
export const BREADCRUMB_SKIP_PATHS = ["teacher", "student", "dashboard"]

// Base paths by role
export const BREADCRUMB_BASE_PATH: Record<UserRole, string> = {
  TEACHER: "/teacher",
  STUDENT: "/student",
  ADMIN: "/admin",
} as const

export type BreadcrumbRole = keyof typeof BREADCRUMB_BASE_PATH
