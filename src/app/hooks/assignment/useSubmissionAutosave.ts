"use client"

import autosaveSubmissionAnswers from "@/app/(dashboard)/data/mutations/submission/autosave-submission-answers.mutation"
import { useDebounce } from "@/app/hooks/assignment/useDebounce"
import { useMutation } from "@blitzjs/rpc"
import { useCallback, useRef } from "react"

interface UseSubmissionAutosaveProps {
  submissionId: string
  assignmentId: string
  answers: { questionId: string; answer: unknown }[]
  onError?: (error: string) => void
  onSuccess?: () => void
}

export function useSubmissionAutosave({
  submissionId,
  assignmentId,
  answers,
  onError,
  onSuccess,
}: UseSubmissionAutosaveProps) {
  const previousAnswersRef = useRef<{ questionId: string; answer: unknown }[] | null>(null)
  const [autosave] = useMutation(autosaveSubmissionAnswers)

  const saveAnswers = useCallback(
    async (answersToSave: { questionId: string; answer: unknown }[]) => {
      try {
        if (answersToSave.length === 0) return

        await autosave({
          submissionId,
          assignmentId,
          answers: answersToSave,
        })

        onSuccess?.()
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Autosave failed"
        onError?.(errorMessage)
        console.error("Autosave error:", error)
      }
    },
    [autosave, submissionId, assignmentId, onError, onSuccess]
  )

  useDebounce(
    answers,
    1000, // Auto save after 1 second of inactivity
    useCallback(
      (debouncedAnswers) => {
        // Don't save if no submissionId or no answers
        if (!submissionId || !debouncedAnswers || debouncedAnswers.length === 0) return

        const currentDataString = JSON.stringify(debouncedAnswers)
        const previousDataString = JSON.stringify(previousAnswersRef.current)

        // Only save if data has changed
        if (previousDataString !== currentDataString && previousAnswersRef.current !== null) {
          saveAnswers(debouncedAnswers)
        }

        previousAnswersRef.current = debouncedAnswers
      },
      [saveAnswers, submissionId]
    )
  )
}
