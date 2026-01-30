import { useQuestionMutations } from "@/lib/hooks/assignment/useQuestionMutations"
import { useQuestionsState } from "@/lib/hooks/assignment/useQuestionsState"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"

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
  addQuestion: () => Promise<BaseQuizQuestion | null>
  updateQuestionField: (id: string, updates: Partial<BaseQuizQuestion>) => void
  removeQuestion: (id: string) => Promise<void>
  shuffleQuestions: () => void
} {
  const {
    questions,
    setQuestions,
    selectedQuestionId,
    setSelectedQuestionId,
    updateQuestionField,
    shuffleQuestions,
  } = useQuestionsState({ initialQuestions })

  const {
    addQuestion: mutateAddQuestion,
    removeQuestion: mutateRemoveQuestion,
    handleSave,
  } = useQuestionMutations()

  const addQuestion = async (): Promise<BaseQuizQuestion | null> => {
    if (!assignmentId) return null

    const nextOrder = questions.length + 1

    const newQuestion = await mutateAddQuestion(assignmentId, nextOrder)
    if (newQuestion && newQuestion.id) {
      const questionWithOrder = { ...newQuestion, order: nextOrder }
      setQuestions((prev) => [...prev, questionWithOrder])
      setSelectedQuestionId(newQuestion.id)
      return questionWithOrder
    }
    return null
  }

  const removeQuestion = async (questionId: string) => {
    const success = await mutateRemoveQuestion(questionId)
    if (success) {
      setQuestions((prev) => {
        const filtered = prev.filter((q) => q.id !== questionId)
        const reordered = filtered.map((q, index) => ({
          ...q,
          order: index + 1,
        }))
        ;(async () => {
          for (const q of reordered) {
            const oldOrder = prev.find((pq) => pq.id === q.id)?.order
            if (q.id && q.order !== oldOrder) {
              await handleSave(q)
            }
          }
        })()
        return reordered
      })
      if (selectedQuestionId === questionId) {
        setSelectedQuestionId(null)
      }
    }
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
