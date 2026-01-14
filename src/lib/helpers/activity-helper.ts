import { LogAction, EntityType } from "@prisma/client"
import {
  PlusCircle,
  Edit3,
  Trash2,
  LogIn,
  FileText,
  CheckCircle2,
  Activity,
  ArrowUpRight,
} from "lucide-react"

export interface ActivityLogItem {
  id: string
  action: LogAction
  entityType: EntityType
  createdAt: Date
  metadata: unknown
}

export function getActivityConfig(log: ActivityLogItem) {
  const entityName =
    {
      COURSE: "Khóa học",
      LESSON: "Bài học",
      EXAM: "Bài kiểm tra",
      SUBMISSION: "Bài nộp",
      USER: "Tài khoản",
      SYSTEM: "Hệ thống",
    }[log.entityType] || "Mục"

  const actionString = log.action.toString()

  switch (actionString) {
    case "CREATE":
      return {
        icon: PlusCircle,
        color: "border-green-200 text-green-600 bg-green-50",
        label: `Đã tạo mới ${entityName}`,
        desc: "Bạn đã thêm nội dung mới.",
      }
    case "UPDATE":
      return {
        icon: Edit3,
        color: "border-blue-200 text-blue-600 bg-blue-50",
        label: `Cập nhật ${entityName}`,
        desc: "Nội dung đã được chỉnh sửa.",
      }
    case "DELETE":
      return {
        icon: Trash2,
        color: "border-red-200 text-red-600 bg-red-50",
        label: `Đã xóa ${entityName}`,
        desc: "Dữ liệu đã bị xóa.",
      }
    case "LOGIN":
      return {
        icon: LogIn,
        color: "border-purple-200 text-purple-600 bg-purple-50",
        label: "Đăng nhập hệ thống",
        desc: "Phiên làm việc mới bắt đầu.",
      }
    case "SUBMIT":
      return {
        icon: FileText,
        color: "border-orange-200 text-orange-600 bg-orange-50",
        label: "Nộp bài tập",
        desc: "Sinh viên vừa nộp bài.",
      }
    case "GRADE":
      return {
        icon: CheckCircle2,
        color: "border-indigo-200 text-indigo-600 bg-indigo-50",
        label: "Đã chấm điểm",
        desc: "Hoàn tất đánh giá.",
      }
    case "ENROLL":
      return {
        icon: ArrowUpRight,
        color: "border-cyan-200 text-cyan-600 bg-cyan-50",
        label: "Ghi danh học viên",
        desc: "Thêm học viên vào khóa học.",
      }
    default:
      return {
        icon: Activity,
        color: "border-gray-200 text-gray-600 bg-gray-50",
        label: "Hoạt động khác",
        desc: `Thao tác ${log.action} trên ${entityName}`,
      }
  }
}
