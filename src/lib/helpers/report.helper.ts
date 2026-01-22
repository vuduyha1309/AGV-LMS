export const calculateProgressPercentage = (summary: string | null | undefined): number => {
  if (!summary || !summary.includes("/")) return 0

  const [done, total] = summary.split("/").map((n) => parseInt(n, 10))

  if (done === undefined || total === undefined) return 0

  if (isNaN(done) || isNaN(total) || total <= 0) return 0

  return Math.round((done / total) * 100)
}
export const parseLearningProgress = (summary: string | null | undefined) => {
  const DEFAULT = { percent: 0, display: "0/0" }

  if (!summary || !summary.includes("/")) {
    return DEFAULT
  }

  const [done, total] = summary.split("/").map(Number)

  if (done === undefined || total === undefined || isNaN(done) || isNaN(total) || total <= 0) {
    return DEFAULT
  }

  return {
    percent: (done / total) * 100,
    display: summary,
  }
}
