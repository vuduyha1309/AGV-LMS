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
