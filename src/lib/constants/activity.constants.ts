import { LogAction } from "@prisma/client"
import {
  Activity,
  Archive,
  CheckCircle2,
  Edit3,
  FileText,
  Globe,
  GraduationCap,
  LogIn,
  LogOut,
  LucideIcon,
  PlusCircle,
  Trash2,
  UserPlus,
} from "lucide-react"

export const ACTION_CONFIG: Record<
  LogAction | "DEFAULT",
  { icon: LucideIcon; color: string; labelTemplate: string }
> = {
  LOGIN: {
    icon: LogIn,
    color: "border-purple-200 text-purple-600 bg-purple-50",
    labelTemplate: "Đăng nhập hệ thống",
  },
  LOGOUT: {
    icon: LogOut,
    color: "border-gray-200 text-gray-500 bg-gray-50",
    labelTemplate: "Đăng xuất",
  },
  CREATE: {
    icon: PlusCircle,
    color: "border-green-200 text-green-600 bg-green-50",
    labelTemplate: "Đã tạo mới {entity}",
  },
  UPDATE: {
    icon: Edit3,
    color: "border-blue-200 text-blue-600 bg-blue-50",
    labelTemplate: "Cập nhật {entity}",
  },
  DELETE: {
    icon: Trash2,
    color: "border-red-200 text-red-600 bg-red-50",
    labelTemplate: "Đã xóa {entity}",
  },
  SUBMIT: {
    icon: FileText,
    color: "border-orange-200 text-orange-600 bg-orange-50",
    labelTemplate: "Nộp bài tập",
  },
  GRADE: {
    icon: CheckCircle2,
    color: "border-indigo-200 text-indigo-600 bg-indigo-50",
    labelTemplate: "Đã chấm điểm",
  },
  COMPLETE: {
    icon: GraduationCap,
    color: "border-emerald-200 text-emerald-600 bg-emerald-50",
    labelTemplate: "Hoàn thành bài học",
  },
  ENROLL: {
    icon: UserPlus,
    color: "border-cyan-200 text-cyan-600 bg-cyan-50",
    labelTemplate: "Ghi danh khóa học",
  },
  PUBLISH: {
    icon: Globe,
    color: "border-sky-200 text-sky-600 bg-sky-50",
    labelTemplate: "Xuất bản nội dung",
  },
  ARCHIVE: {
    icon: Archive,
    color: "border-stone-200 text-stone-600 bg-stone-50",
    labelTemplate: "Lưu trữ nội dung",
  },
  EXPORT: { icon: Activity, color: "", labelTemplate: "Xuất dữ liệu" },
  VIEW_SENSITIVE: { icon: Activity, color: "", labelTemplate: "Truy cập thông tin bảo mật" },
  UNENROLL: { icon: Activity, color: "", labelTemplate: "Hủy ghi danh" },

  DEFAULT: {
    icon: Activity,
    color: "border-gray-200 text-gray-600 bg-gray-50",
    labelTemplate: "Hoạt động khác",
  },
}

export const ENTITY_NAMES: Record<string, string> = {
  COURSE: "khóa học",
  LESSON: "bài học",
  ASSIGNMENT: "bài tập",
  SUBMISSION: "bài nộp",
  EXAM: "bài tập",
  USER: "tài khoản",
  SYSTEM: "hệ thống",
}
