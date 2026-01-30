import getAssignmentDetail from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { QUESTION_TYPE } from "@/lib/constants"
import { ASSIGNMENT_PATTERNS } from "@/lib/constants/assignment.constants"
import { letterToIndex } from "@/lib/helpers/upload-assignment-files"
import type { BaseQuizQuestion, FormData, RubricItem } from "@/lib/types/assignment.types"
import { DbQuestion } from "@/lib/types/question.types"
import { useQuery } from "@blitzjs/rpc"
import { AssignmentFile, AssignmentStatus } from "@prisma/client"
import { useCallback, useEffect, useRef, useState } from "react"

function mapDbQuestionsToQuizQuestions(dbQuestions: DbQuestion[]): BaseQuizQuestion[] {
  return dbQuestions.map((q) => {
    const content = q.content as Record<string, unknown> | null
    const type = content?.type
    const options = (content?.options as string[]) || []

    const answerObj = q.answer as Record<string, unknown> | null
    let extractedAnswer: string | string[] | null = null

    if (answerObj?.value !== undefined) {
      if (type === QUESTION_TYPE.SINGLE_CHOICE) {
        const answerValue = answerObj.value as string
        const letterMatch = answerValue.match(ASSIGNMENT_PATTERNS.SINGLE_CHOICE_LETTER)
        const answerIndex = letterMatch
          ? letterToIndex(letterMatch[0])
          : options.indexOf(answerValue)
        extractedAnswer = {
          value: answerValue,
          index: answerIndex >= 0 ? answerIndex : 0,
        } as unknown as string
      } else {
        extractedAnswer = answerObj.value as string
      }
    } else if (answerObj?.values !== undefined) {
      extractedAnswer = answerObj.values as string[]
    }

    if (type === QUESTION_TYPE.SINGLE_CHOICE) {
      return {
        id: q.id,
        question: q.question || "",
        content: {
          type: QUESTION_TYPE.SINGLE_CHOICE,
          options,
        },
        answer: extractedAnswer,
      }
    }

    if (type === QUESTION_TYPE.FILL_BLANK) {
      return {
        id: q.id,
        question: q.question || "",
        content: {
          type: QUESTION_TYPE.FILL_BLANK,
          options,
        },
        answer: extractedAnswer || "",
      }
    }

    return {
      id: q.id,
      question: q.question || "",
      type: QUESTION_TYPE.SINGLE_CHOICE,
      content: {
        type: QUESTION_TYPE.SINGLE_CHOICE,
        options: [],
      },
      answer: null,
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

    if (data) {
      setFormData({
        title: data.assignmentName || "",
        description: data.description || "",
        instructions: data.instructions || "",
        duration: data.duration || 60,
        maxScore: data.maxScore || 100,
        assignmentStatus: (data.assignmentStatus as AssignmentStatus) || AssignmentStatus.DRAFT,
        tags: (data.tags as string[]) || [],
        questions: data.questions ? mapDbQuestionsToQuizQuestions(data.questions) : [],
        shouldShuffleQuestions: data.shouldShuffleQuestions || false,
        rubric: Array.isArray(data.rubric) ? (data.rubric as unknown as RubricItem[]) : [],
        attachments: data.attachments
          ? (data.attachments as AssignmentFile[]).map((file) => ({
              id: file.id,
              fileName: file.fileName,
              objectKey: file.objectKey,
              fileSize: file.fileSize || 0,
              fileType: file.fileType || "",
            }))
          : [],
      })
      if (!loadedRef.current) {
        loadedRef.current = true
        setIsLoading(false)
      }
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
