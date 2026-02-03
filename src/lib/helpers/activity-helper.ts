import { ACTION_CONFIG, ENTITY_NAMES } from "@/lib/constants/activity.constants"
import { ActivityLogItem, ActivityMetadata, FormattedActivity } from "@/lib/types/activity.types"

export const formatActivityItem = (item: ActivityLogItem): FormattedActivity => {
  const meta = (item.metadata as ActivityMetadata) || {}

  const config = ACTION_CONFIG[item.action] || ACTION_CONFIG.DEFAULT

  let entityName = ENTITY_NAMES[item.entityType]

  if (!entityName && item.entityType === "EXAM") {
    entityName = "bài tập"
  }

  if (!entityName) {
    entityName = "đối tượng"
  }

  let label = config.labelTemplate.replace("{entity}", entityName)

  if (item.entityType === "SUBMISSION") {
    if (item.action === "CREATE") label = "Nộp bài tập"
    else if (item.action === "UPDATE" && meta.score !== undefined) label = "Đã chấm điểm"
  } else if (item.entityType === "EXAM") {
    if (item.action === "PUBLISH") label = "Xuất bản bài tập"
    if (item.action === "ARCHIVE") label = "Lưu nháp bài tập"
  } else if (item.entityType === "LESSON") {
    if ((item.action === "UPDATE" || item.action === "COMPLETE") && meta.isCompleted) {
      label = "Hoàn thành bài học"
    }
  } else if (item.action === "LOGIN") label = "Đăng nhập"
  else if (item.action === "LOGOUT") label = "Đăng xuất"

  let detailText = "Không có chi tiết"

  if (meta.description) {
    detailText = String(meta.description)
  } else {
    switch (item.action) {
      case "LOGIN":
        detailText = "Đăng nhập vào hệ thống"
        break
      case "LOGOUT":
        detailText = "Đăng xuất khỏi hệ thống"
        break
      case "CREATE":
        if (item.entityType === "USER") {
          detailText = `Tài khoản: ${meta.targetEmail || meta.title || "Mới"}`
        } else {
          detailText = meta.title ? `Đã tạo: ${String(meta.title)}` : `Tạo mới ${entityName}`
        }
        break
      case "UPDATE":
        detailText = meta.title ? `Cập nhật: ${String(meta.title)}` : "Cập nhật thông tin"
        break
      case "DELETE":
        detailText = meta.title ? `Đã xóa: ${String(meta.title)}` : `Xóa ${entityName}`
        break
      case "PUBLISH":
        detailText = meta.title ? `Đã xuất bản: ${String(meta.title)}` : "Đã xuất bản"
        break
      case "ARCHIVE":
        detailText = meta.title ? `Đã ẩn: ${String(meta.title)}` : "Đã chuyển về nháp"
        break
      case "SUBMIT":
        detailText = meta.assignmentTitle
          ? `Bài tập: ${String(meta.assignmentTitle)}`
          : "Đã nộp bài tập"
        break
      default:
        if (meta.title) detailText = String(meta.title)
        else if (meta.assignmentTitle) detailText = String(meta.assignmentTitle)
        else if (meta.lessonTitle) detailText = String(meta.lessonTitle)
        break
    }
  }

  const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })

  return {
    id: item.id,
    icon: config.icon,
    color: config.color,
    label,
    timeString,
    detailText,
  }
}
