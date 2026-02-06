"use client"

import { ANSWER_DISPLAY_COLORS } from "@/lib/constants"
import { formatDateWithTimeVN } from "@/lib/helpers/format-times"
import { getScoreColor } from "@/lib/helpers/score-color.helper"
import { SubmissionStatus } from "@prisma/client"

interface Submission {
  id: string
  status: SubmissionStatus
  score: number | null
  feedback: string | null
  submittedAt: Date
}

interface StudentAssignmentStatusCardProps {
  submission: Submission | null
  maxScore: number
}

const getStatusMessage = (status: SubmissionStatus | null): { title: string; message: string } => {
  switch (status) {
    case SubmissionStatus.GRADED:
      return {
        title: "Bài đã được chấm điểm",
        message: "Bài tập của bạn đã được chấm điểm, hãy kiểm tra kết quả",
      }
    case SubmissionStatus.SUBMITTED:
    case SubmissionStatus.LATE:
      return {
        title: "Đã nộp bài",
        message: "Bài của bạn đã được nộp, hãy chờ giáo viên chấm bài",
      }
    case SubmissionStatus.NOT_SUBMITTED:
      return {
        title: "Chưa nộp",
        message: "Bạn chưa nộp bài tập, hãy làm bài ngay",
      }
    case SubmissionStatus.NOT_ASSIGNED:
      return {
        title: "Chưa sẵn sàng",
        message: "Bạn cần hoàn thành tất cả bài học trước để mở khóa bài tập này",
      }
    default:
      return {
        title: "Chưa bắt đầu",
        message: "Bạn chưa học đến bài này, vui lòng học tiếp để mở khóa bài tập",
      }
  }
}

export function StudentAssignmentStatusCard({
  submission,
  maxScore,
}: StudentAssignmentStatusCardProps) {
  const status = submission?.status || null
  const { title, message } = getStatusMessage(status)

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border">
      <div className="grid grid-cols-2 gap-6">
        {/* Left Column: Status */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <div
            className={`${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.bg} border ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.border} rounded-lg p-4`}
          >
            <p className={`text-sm ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.text}`}>{message}</p>
          </div>
          {submission && (
            <div>
              <p className="text-xs text-gray-600 uppercase tracking-wider">Thời gian nộp</p>
              <p className="text-sm text-gray-900 mt-1">
                {formatDateWithTimeVN(submission.submittedAt)}
              </p>
            </div>
          )}
        </div>

        {submission && (
          <div className="space-y-4 border-l border-border pl-6 min-w-0">
            {submission.score !== null && (
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-wider">Điểm số</p>
                <p
                  className={`text-2xl font-bold mt-1 ${
                    getScoreColor(submission.score, maxScore as 100).textColor
                  }`}
                >
                  {submission.score} / {maxScore}
                </p>
              </div>
            )}

            {submission.feedback && (
              <div>
                <p className="text-xs text-gray-600 uppercase tracking-wider">Nhận xét</p>
                <div className="text-sm text-gray-700 mt-2 whitespace-pre-wrap break-words">
                  {submission.feedback}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
