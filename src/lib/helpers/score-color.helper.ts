import { DEFAULT_VALUES } from "@/lib/constants"

export interface ScoreColorResult {
  backgroundColor: string
  textColor: string
}

export const getScoreColor = (
  score: number,
  maxScore: number = DEFAULT_VALUES.MAX_ASSIGNMENT_SCORE
): ScoreColorResult => {
  const safeMaxScore = maxScore === 0 ? 10 : maxScore

  const percentage = (score / safeMaxScore) * 100

  if (percentage < 40) {
    return {
      backgroundColor: "bg-red-50 border-red-200",
      textColor: "text-red-600",
    }
  } else if (percentage < 60) {
    return {
      backgroundColor: "bg-yellow-50 border-yellow-200",
      textColor: "text-yellow-600",
    }
  } else if (percentage < 80) {
    return {
      backgroundColor: "bg-blue-50 border-blue-200",
      textColor: "text-blue-600",
    }
  } else {
    return {
      backgroundColor: "bg-green-50 border-green-200",
      textColor: "text-green-600",
    }
  }
}
