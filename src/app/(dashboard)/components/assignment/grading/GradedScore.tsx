interface GradedScoreProps {
  score: number
  feedback: string | null
  gradedAt: Date | null
  maxScore?: number
}

import { DEFAULT_VALUES } from "@/lib/constants"
import { formatDateWithTimeVN } from "@/lib/helpers/format-times"
import { getScoreColor } from "@/lib/helpers/score-color.helper"

export function GradedScore({
  score,
  feedback,
  gradedAt,
  maxScore = DEFAULT_VALUES.MAX_ASSIGNMENT_SCORE,
}: GradedScoreProps) {
  const { backgroundColor, textColor } = getScoreColor(score, maxScore as 100)
  return (
    <div className="bg-background rounded-[22px] p-6 border border-border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Kết quả chấm điểm</h3>

      <div className="space-y-4">
        <div className={`p-4 border rounded-lg ${backgroundColor}`}>
          <p className="text-sm font-medium text-gray-700 mb-1">Điểm số</p>
          <p className={`text-3xl font-bold ${textColor}`}>
            {score}/{maxScore}
          </p>
        </div>

        {feedback && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Nhận xét</p>
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-sm text-gray-900 whitespace-pre-wrap">{feedback}</p>
            </div>
          </div>
        )}

        {gradedAt && (
          <p className="text-xs text-gray-500">
            Chấm điểm lúc: <span className="font-medium">{formatDateWithTimeVN(gradedAt)}</span>
          </p>
        )}
      </div>
    </div>
  )
}
