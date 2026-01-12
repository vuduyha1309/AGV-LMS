/**
 * Format a date to display as "MMM DD, YYYY" (e.g., "Oct 12, 2023")
 */
export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}
