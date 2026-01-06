export function formatAssignmentId(index: number, prefix = "A"): string {
  return `${prefix}${index + 1}`
}
