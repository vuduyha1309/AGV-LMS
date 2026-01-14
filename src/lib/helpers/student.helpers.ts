interface AssignmentScore {
  score: number | null
  maxScore: number
}

export const calculateAverageScore = (assignments: AssignmentScore[]) => {
  const gradedAssignments = assignments.filter((a) => a.score !== null && a.maxScore > 0)
  if (gradedAssignments.length === 0) return 0

  const totalPercentage = gradedAssignments.reduce((acc, curr) => {
    const percentage = (curr.score || 0) / curr.maxScore
    return acc + percentage
  }, 0)

  const average = (totalPercentage / gradedAssignments.length) * 100

  return Math.round(average * 10) / 10
}

export const getGrade = (score: number) => {
  if (score >= 90) return "Xuất sắc"
  if (score >= 80) return "Giỏi"
  if (score >= 65) return "Khá"
  if (score >= 50) return "Trung bình"
  return "Yếu"
}
