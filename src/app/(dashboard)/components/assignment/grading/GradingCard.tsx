"use client"

import { GradedScore } from "@/app/(dashboard)/components/assignment/grading/GradedScore"
import { GradingActions } from "@/app/(dashboard)/components/assignment/grading/GradingActions"
import { GradingForm } from "@/app/(dashboard)/components/assignment/grading/GradingForm"
import { SubmissionStatus } from "@prisma/client"
import { useState } from "react"

interface GradingCardProps {
  submissionId: string
  submissionStatus: SubmissionStatus
  submissionScore: number | null
  submissionFeedback: string | null
  submissionGradedAt: Date | null
  assignmentMaxScore?: number
  onGradingSuccess?: () => void
}

export function GradingCard({
  submissionId,
  submissionStatus,
  submissionScore,
  submissionFeedback,
  submissionGradedAt,
  assignmentMaxScore,
  onGradingSuccess,
}: GradingCardProps) {
  const [localScore, setLocalScore] = useState<number | null>(submissionScore)
  const [localFeedback, setLocalFeedback] = useState<string | null>(submissionFeedback)
  const [localGradedAt, setLocalGradedAt] = useState<Date | null>(submissionGradedAt)

  const isGraded = submissionStatus === SubmissionStatus.GRADED || localScore !== null

  const handleGradingSuccess = (score: number, feedback: string, gradedAt: Date) => {
    setLocalScore(score)
    setLocalFeedback(feedback)
    setLocalGradedAt(gradedAt)
    onGradingSuccess?.()
  }

  if (isGraded && localScore !== null) {
    return (
      <div className="space-y-3">
        <GradedScore score={localScore} feedback={localFeedback} gradedAt={localGradedAt} />
        <GradingActions />
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="bg-background rounded-[22px] p-6 border border-border">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chấm điểm</h3>
        <GradingForm
          submissionId={submissionId}
          assignmentMaxScore={assignmentMaxScore}
          onSuccess={handleGradingSuccess}
        />
        <div className="mt-4 pt-4 border-t border-gray-200">
          <GradingActions />
        </div>
      </div>
    </div>
  )
}
