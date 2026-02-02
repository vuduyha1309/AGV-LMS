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
  const [scoreError, setScoreError] = useState<string | null>(null)

  const [saveGrade] = useMutation(saveSubmissionGrade)

  const handleScoreChange = (value: string) => {
    if (value === "") {
      setScore("")
      setScoreError(null)
      return
    }

    const scoreNum = Number(value)
    const maxScore = assignmentMaxScore ?? 100

    if (!isNaN(scoreNum) && scoreNum >= 1 && scoreNum <= maxScore) {
      setScore(value)
      setScoreError(null)
    } else if (!isNaN(scoreNum)) {
      const errorMsg = GRADING_ERROR_MESSAGES.INVALID_SCORE.replace("{maxScore}", String(maxScore))
      setScoreError(errorMsg)
    }
  }

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault()
    setError(null)

    if (!score || isNaN(Number(score))) {
      const errorMsg = GRADING_ERROR_MESSAGES.SCORE_REQUIRED
      setScoreError(errorMsg)
      setError(errorMsg)
      setShowErrorDialog(true)
      return
    }

    const scoreNum = Number(score)
    const maxScore = assignmentMaxScore ?? 100
    if (scoreNum < 1 || scoreNum > maxScore) {
      const errorMsg = GRADING_ERROR_MESSAGES.INVALID_SCORE.replace("{maxScore}", String(maxScore))
      setScoreError(errorMsg)
      setError(errorMsg)
      setShowErrorDialog(true)
      return
    }

    if (!isConfirming) {
      setIsConfirming(true)
      return
    }

    try {
      setIsLoading(true)
      const scoreNum = Number(score)
      await saveGrade({
        submissionId,
        score: scoreNum,
        feedback,
      })

      setScore("")
      setFeedback("")
      setIsConfirming(false)
      setScoreError(null)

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
    handleScoreChange,
    feedback,
    setFeedback,
    isLoading,
    error,
    showErrorDialog,
    setShowErrorDialog,
    isConfirming,
    setIsConfirming,
    handleSubmit,
    scoreError,
  }
}
