import { EntityType, LogAction } from "@prisma/client"
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Edit3,
  FileText,
  LogIn,
  LucideIcon,
  PlusCircle,
  Trash2,
} from "lucide-react"

export interface ActivityMetadata {
  description?: string
  title?: string
  targetEmail?: string
  [key: string]: unknown
}

export interface ActivityLogItem {
  id: string
  action: LogAction
  entityType: EntityType
  createdAt: Date
  metadata: unknown
}

export interface FormattedActivity {
  id: string
  icon: LucideIcon
  color: string
  label: string
  timeString: string
  detailText: string
}

function getActivityConfig(action: LogAction, entityType: EntityType) {
  const entityName =
    {
      COURSE: "Khóa học",
      LESSON: "Bài học",
      EXAM: "Bài kiểm tra",
      SUBMISSION: "Bài nộp",
      USER: "Tài khoản",
      SYSTEM: "Hệ thống",
    }[entityType] || "Mục"

  switch (action) {
    case "CREATE":
      return {
        icon: PlusCircle,
        color: "border-green-200 text-green-600 bg-green-50",
        label: `Đã tạo mới ${entityName}`,
      }
    case "UPDATE":
      return {
        icon: Edit3,
        color: "border-blue-200 text-blue-600 bg-blue-50",
        label: `Cập nhật ${entityName}`,
      }
    case "DELETE":
      return {
        icon: Trash2,
        color: "border-red-200 text-red-600 bg-red-50",
        label: `Đã xóa ${entityName}`,
      }
    case "LOGIN":
      return {
        icon: LogIn,
        color: "border-purple-200 text-purple-600 bg-purple-50",
        label: "Đăng nhập hệ thống",
      }
    case "SUBMIT":
      return {
        icon: FileText,
        color: "border-orange-200 text-orange-600 bg-orange-50",
        label: "Nộp bài tập",
      }
    case "GRADE":
      return {
        icon: CheckCircle2,
        color: "border-indigo-200 text-indigo-600 bg-indigo-50",
        label: "Đã chấm điểm",
      }
    case "ENROLL":
      return {
        icon: ArrowUpRight,
        color: "border-cyan-200 text-cyan-600 bg-cyan-50",
        label: "Ghi danh học viên",
      }
    default:
      return {
        icon: Activity,
        color: "border-gray-200 text-gray-600 bg-gray-50",
        label: "Hoạt động khác",
      }
  }
}

export const formatActivityItem = (item: ActivityLogItem): FormattedActivity => {
  const { icon, color, label } = getActivityConfig(item.action, item.entityType)

  const meta = (item.metadata as ActivityMetadata) || {}

  const detailText = meta.description || meta.title || meta.targetEmail || "Không có chi tiết"

  const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })

  return {
    id: item.id,
    icon,
    color,
    label,
    timeString,
    detailText,
  }
}
