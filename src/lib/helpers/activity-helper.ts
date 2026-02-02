import { ACTION_CONFIG, ENTITY_NAMES } from "@/lib/constants/activity.constants"
import { ActivityLogItem, ActivityMetadata, FormattedActivity } from "@/lib/types/activity.types"

export const formatActivityItem = (item: ActivityLogItem): FormattedActivity => {
  const meta = (item.metadata as ActivityMetadata) || {}

  const config = ACTION_CONFIG[item.action] || ACTION_CONFIG.DEFAULT

  const entityName = ENTITY_NAMES[item.entityType] || "mục"
  const label = config.labelTemplate.replace("{entity}", entityName)

  const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  })

  let detailText = meta.title || meta.description || "Không có chi tiết"

  switch (item.action) {
    case "LOGIN":
      detailText = "Đăng nhập thành công"
      break
    case "LOGOUT":
      detailText = "Đăng xuất khỏi hệ thống"
      break
    case "CREATE":
      if (item.entityType === "USER") detailText = `Tài khoản: ${meta.targetEmail || meta.title}`
      break
    case "UPDATE":
      detailText = meta.title ? `Đã lưu thay đổi: ${meta.title}` : "Cập nhật thông tin"
      break
    case "SUBMIT":
      detailText =
        meta.title || meta.assignmentTitle
          ? `Đã nộp bài: ${meta.title || meta.assignmentTitle}`
          : "Đã nộp bài tập"
      break
    case "GRADE":
      if (meta.studentName && meta.score !== undefined) {
        detailText = `${meta.studentName} - ${meta.assignmentTitle || "Bài tập"} (${meta.score}/${
          meta.maxScore
        })`
      } else {
        detailText = "Đã cập nhật điểm số"
      }
      break
    case "COMPLETE":
      detailText = `Đã học xong: ${meta.title}`
      break
    case "ENROLL":
      detailText = `Tham gia khóa: ${meta.title}`
      break
    case "PUBLISH":
      detailText = `Đã công khai: ${meta.title}`
      break
    case "ARCHIVE":
      detailText = `Đã ẩn: ${meta.title}`
      break
  }

  return {
    id: item.id,
    icon: config.icon,
    color: config.color,
    label,
    timeString,
    detailText,
  }
}
