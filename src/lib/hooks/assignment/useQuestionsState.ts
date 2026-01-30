import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { QuestionType } from "@/lib/types/question.types"
import { useCallback, useEffect, useRef, useState } from "react"

export interface Question {
  id: string
  question: string
  content?: {
    type: QuestionType
    options?: string[]
    [key: string]: unknown
  }
  answer?: Record<string, unknown>
}

interface UseQuestionsStateProps {
  initialQuestions?: BaseQuizQuestion[]
}

export function useQuestionsState({ initialQuestions = [] }: UseQuestionsStateProps) {
  const [questions, setQuestions] = useState<BaseQuizQuestion[]>(() =>
    initialQuestions.map((q, index) => ({
      ...q,
      order: q.order || index + 1,
    }))
  )
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null)
  const hasInitializedRef = useRef(false)

  useEffect(() => {
    if (!hasInitializedRef.current && initialQuestions && initialQuestions.length > 0) {
      setQuestions(
        initialQuestions.map((q, index) => ({
          ...q,
          order: q.order || index + 1,
        }))
      )
      hasInitializedRef.current = true
    }
    if (hasInitializedRef.current && initialQuestions.length !== questions.length) {
      setQuestions(
        initialQuestions.map((q, index) => ({
          ...q,
          order: q.order || index + 1,
        }))
      )
    }
  }, [initialQuestions, questions.length])

  const updateQuestionField = useCallback(
    (questionId: string, updates: Partial<BaseQuizQuestion>) => {
      setQuestions((prev) =>
        prev.map((q) => {
          if (q.id === questionId) {
            const updated = { ...q, ...updates }
            return updated
          }
          return q
        })
      )
    },
    []
  )

  const shuffleQuestions = () => {
    setQuestions((prev) => {
      const shuffled = [...prev]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      return shuffled
    })
  }

  return {
    questions,
    setQuestions,
    selectedQuestionId,
    setSelectedQuestionId,
    updateQuestionField,
    shuffleQuestions,
  }
}
