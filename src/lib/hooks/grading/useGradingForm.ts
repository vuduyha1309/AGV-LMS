"use client"

import saveSubmissionGrade from "@/app/(dashboard)/data/mutations/submission/save-submission-grade.mutation"
import { GRADING_ERROR_MESSAGES } from "@/lib/constants/grading.constants"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

interface UseGradingFormProps {
  submissionId: string
  assignmentMaxScore?: number
  onSuccess?: (score: number, feedback: string, gradedAt: Date) => void
}

export function useGradingForm({
  submissionId,
  assignmentMaxScore,
  onSuccess,
}: UseGradingFormProps) {
  const [score, setScore] = useState<string>("")
  const [feedback, setFeedback] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)

  const [saveGrade] = useMutation(saveSubmissionGrade)

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)

    if (!score || isNaN(Number(score))) {
      setError(GRADING_ERROR_MESSAGES.SCORE_REQUIRED)
      setShowErrorDialog(true)
      return
    }

    const scoreNum = Number(score)
    const maxScore = assignmentMaxScore ?? 100
    if (scoreNum < 0 || scoreNum > maxScore) {
      setError(GRADING_ERROR_MESSAGES.INVALID_SCORE.replace("{maxScore}", String(maxScore)))
      setShowErrorDialog(true)
      return
    }

    if (!isConfirming) {
      setIsConfirming(true)
      return
    }

    try {
      setIsLoading(true)
      await saveGrade({
        submissionId,
        score: scoreNum,
        feedback,
      })

      setScore("")
      setFeedback("")
      setIsConfirming(false)

      onSuccess?.(scoreNum, feedback, new Date())
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : GRADING_ERROR_MESSAGES.SAVE_FAILED
      setError(errorMessage)
      setShowErrorDialog(true)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    score,
    setScore,
    feedback,
    setFeedback,
    isLoading,
    error,
    showErrorDialog,
    setShowErrorDialog,
    isConfirming,
    setIsConfirming,
    handleSubmit,
  }
}
