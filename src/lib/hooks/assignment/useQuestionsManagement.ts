import { useQuestionMutations } from "@/lib/hooks/assignment/useQuestionMutations"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { QuestionType } from "@/lib/types/question.types"
import { useCallback, useEffect, useState } from "react"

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

interface UseQuestionsManagementProps {
  assignmentId: string | null
  initialQuestions?: BaseQuizQuestion[]
}

export function useQuestionsManagement({
  assignmentId,
  initialQuestions = [],
}: UseQuestionsManagementProps): {
  questions: BaseQuizQuestion[]
  selectedQuestionId: string | null
  setSelectedQuestionId: (id: string | null) => void
  addQuestion: () => Promise<void>
  updateQuestionField: (id: string, updates: Partial<BaseQuizQuestion>) => void
  removeQuestion: (id: string) => Promise<void>
  shuffleQuestions: () => void
} {
  const [questions, setQuestions] = useState<BaseQuizQuestion[]>(() =>
    initialQuestions.map((q, index) => ({
      ...q,
      order: q.order || index + 1,
    }))
  )
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null)

  const {
    addQuestion: mutateAddQuestion,
    removeQuestion: mutateRemoveQuestion,
    handleSave,
  } = useQuestionMutations()

  useEffect(() => {
    if (initialQuestions && initialQuestions.length > 0) {
      setQuestions(
        initialQuestions.map((q, index) => ({
          ...q,
          order: q.order || index + 1,
        }))
      )
    }
  }, [initialQuestions])

  const addQuestion = async () => {
    if (!assignmentId) return

    const nextOrder = questions.length + 1

    const newQuestion = await mutateAddQuestion(assignmentId, nextOrder)
    if (newQuestion && newQuestion.id) {
      setQuestions((prev) => [...prev, { ...newQuestion, order: nextOrder }])
      setSelectedQuestionId(newQuestion.id)
    }
  }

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

  const removeQuestion = async (questionId: string) => {
    const success = await mutateRemoveQuestion(questionId)
    if (success) {
      setQuestions((prev) => {
        const filtered = prev.filter((q) => q.id !== questionId)
        const reordered = filtered.map((q, index) => ({
          ...q,
          order: index + 1,
        }))
        // Auto-save the updated order for remaining questions
        reordered.forEach((q) => {
          const oldOrder = prev.find((pq) => pq.id === q.id)?.order
          if (q.id && q.order !== oldOrder) {
            handleSave(q)
          }
        })
        return reordered
      })
      if (selectedQuestionId === questionId) {
        setSelectedQuestionId(null)
      }
    }
  }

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
    selectedQuestionId,
    setSelectedQuestionId,
    addQuestion,
    updateQuestionField,
    removeQuestion,
    shuffleQuestions,
  }
}
