/**
 *
 * @param dateString
 * @returns
 */
export const formatTimeAgo = (dateString: Date | string | null): string => {
  if (!dateString) return "Chưa hoạt động"

  const date = new Date(dateString)
  const now = new Date()

  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) return "Vừa xong"

  if (diffInSeconds < 3600) {
    return `${Math.floor(diffInSeconds / 60)} phút trước`
  }

  if (diffInSeconds < 86400) {
    return `${Math.floor(diffInSeconds / 3600)} giờ trước`
  }

  return `${Math.floor(diffInSeconds / 86400)} ngày trước`
}
