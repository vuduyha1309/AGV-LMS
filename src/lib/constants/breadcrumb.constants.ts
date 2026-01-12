import { UserRole } from "@prisma/client"

// Breadcrumb Route Name Mapping
export const ROUTE_NAME_MAP: Record<string, string> = {
  dashboard: "Dashboard",
  teacher: "Teacher",
  student: "Student",
  courses: "Courses",
  create: "Create",
  edit: "Edit",
  students: "Students",
  settings: "Settings",
  assignments: "Assignments",
  assignment: "Assignment",
  schedule: "Schedule",
  notifications: "Notifications",
  progress: "Progress",
}

// Role prefixes to skip in breadcrumb
export const BREADCRUMB_SKIP_PATHS = ["teacher", "student", "dashboard"]

// Base paths by role
export const BREADCRUMB_BASE_PATH: Record<UserRole, string> = {
  TEACHER: "/teacher/dashboard",
  STUDENT: "/student/dashboard",
  ADMIN: "/admin/dashboard",
} as const

export type BreadcrumbRole = keyof typeof BREADCRUMB_BASE_PATH
