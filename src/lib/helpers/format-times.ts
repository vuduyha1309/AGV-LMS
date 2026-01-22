export function formatDateToInputValue(date: Date | null | undefined): string {
  if (!date) return ""
  try {
    return new Date(date).toISOString().split("T")[0]
  } catch {
    return ""
  }
}

export function formatDateWithTime(date: Date | null | undefined): string {
  if (!date) return ""
  try {
    const d = new Date(date)
    const dateStr = d.toISOString().split("T")[0]
    const timeStr = d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    return `${dateStr} ${timeStr}`
  } catch {
    return ""
  }
}
export const formatTimeVN = (date: Date) => {
  return date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  })
}

export const formatDateWithTimeVN = (date: Date | null | undefined): string => {
  if (!date) return ""
  try {
    return new Date(date).toLocaleString("vi-VN")
  } catch {
    return ""
  }
}
export function parseInputValueToDate(dateString: string): Date | null {
  if (!dateString) return null
  return new Date(dateString)
}

export function formatDateToISOString(date: Date | null | undefined): string | undefined {
  if (!date) return undefined
  try {
    return new Date(date).toISOString()
  } catch {
    return undefined
  }
}

export function formatDuration(minutes: number): string {
  const mins = Math.floor(minutes)
  const secs = Math.round((minutes - mins) * 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function formatDurationText(minutes: number): string {
  if (minutes < 1) {
    return `${Math.round(minutes * 60)} sec`
  }
  if (Number.isInteger(minutes)) {
    return `${minutes} MIN`
  }
  return formatDuration(minutes)
}
export const formatDurationToHours = (durationInMinutes: number | null): string => {
  if (!durationInMinutes) return "Không có"

  const hours = Math.floor(durationInMinutes / 60)
  const minutes = durationInMinutes % 60

  if (hours === 0) {
    return `${minutes}p`
  }
  if (minutes === 0) {
    return `${hours}h`
  }
  return `${hours}h${minutes}p`
}
