"use client"

import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { QUESTION_TYPE } from "@/lib/constants"
import type { BaseQuizQuestion, FormData, RubricItem } from "@/lib/types/assignment.types"
import { DbQuestion } from "@/lib/types/question.types"
import { useQuery } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import { useCallback, useEffect, useRef, useState } from "react"

function mapDbQuestionsToQuizQuestions(dbQuestions: DbQuestion[]): BaseQuizQuestion[] {
  return dbQuestions.map((q) => {
    const content = q.content as Record<string, unknown> | null
    const type = content?.type

    if (type === QUESTION_TYPE.SINGLE_CHOICE) {
      return {
        id: q.id,
        question: q.question || "",
        content: {
          type: QUESTION_TYPE.SINGLE_CHOICE,
          options: (content?.options as string[]) || [],
          body: (content?.body as string) || "",
        },
        answer: (q.answer as string) || "",
      }
    }

    if (type === QUESTION_TYPE.FILL_BLANK) {
      return {
        id: q.id,
        question: q.question || "",
        content: {
          type: QUESTION_TYPE.FILL_BLANK,
          options: (content?.options as string[]) || [],
          body: (content?.body as string) || "",
        },
        answer: (q.answer as string) || "",
      }
    }

    return {
      id: q.id,
      question: q.question || "",
      type: QUESTION_TYPE.SINGLE_CHOICE,
      content: {
        type: QUESTION_TYPE.SINGLE_CHOICE,
        options: [],
        body: "",
      },
      answer: "",
    }
  })
}
interface UseEditAssignmentFormProps {
  assignmentId: string
}

interface UseEditAssignmentFormReturn {
  formData: FormData | null
  handleFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  setFormData: (data: FormData) => void
  isLoading: boolean
  error: Error | null
}

export function useEditAssignmentForm({
  assignmentId,
}: UseEditAssignmentFormProps): UseEditAssignmentFormReturn {
  const [formData, setFormData] = useState<FormData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const loadedRef = useRef(false)
  const [data, { error: queryError }] = useQuery(getAssignmentDetail, assignmentId)

  useEffect(() => {
    if (queryError) {
      setError(queryError)
      setIsLoading(false)
      return
    }

    if (data && !loadedRef.current) {
      setFormData({
        title: data.assignmentName || "",
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || 60,
        maxScore: data.maxScore || 100,
        assignmentStatus: AssignmentStatus.DRAFT,
        tags: (data.tags as string[]) || [],

        questions: data.questions ? mapDbQuestionsToQuizQuestions(data.questions) : [],
        canSubmitLate: data.canSubmitLate || false,
        shouldRequireFileUpload: data.shouldRequireFileUpload ?? true,
        shouldShuffleQuestions: data.shouldShuffleQuestions || false,
        rubric: Array.isArray(data.rubric) ? (data.rubric as unknown as RubricItem[]) : [],
      })
      loadedRef.current = true
      setIsLoading(false)
    }
  }, [data, queryError])

  const handleFormChange = useCallback((key: keyof FormData, value: FormData[keyof FormData]) => {
    setFormData((prev) => {
      if (!prev) return null
      return {
        ...prev,
        [key]: value,
      }
    })
  }, [])

  return {
    error,

    formData,
    handleFormChange,
    setFormData,
    isLoading,
  }
}
