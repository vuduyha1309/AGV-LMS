import createQuestionMutation from "@/app/(dashboard)/data/mutations/create-question.mutation"
import deleteQuestionMutation from "@/app/(dashboard)/data/mutations/delete-question.mutation"
import updateQuestionMutation from "@/app/(dashboard)/data/mutations/update-question.mutation"
import { useDebounce } from "@/app/hooks/assignment/useDebounce"
import { QUESTION_TYPE } from "@/lib/constants"
import { QuestionType } from "@/lib/types/question.types"
import { useMutation } from "@blitzjs/rpc"
import { useCallback, useState } from "react"

export interface Question {
  id: string
  question: string
  content?: {
    type: QuestionType
    options?: string[]
    body?: string
    [key: string]: unknown
  }
  answer?: Record<string, unknown>
}

interface UseQuestionsManagementProps {
  assignmentId: string | null
  initialQuestions?: Question[]
}

export function useQuestionsManagement({
  assignmentId,
  initialQuestions = [],
}: UseQuestionsManagementProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions)
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)

  const [createQuestion] = useMutation(createQuestionMutation)
  const [updateQuestion] = useMutation(updateQuestionMutation)
  const [deleteQuestion] = useMutation(deleteQuestionMutation)

  const handleSave = useCallback(
    async (question: Question) => {
      try {
        await updateQuestion({
          id: question.id,
          question: question.question,
          content: question.content,
          answer: question.answer,
        })
      } catch (error) {
        console.error("Failed to save question:", error)
      }
    },
    [updateQuestion]
  )

  useDebounce(editingQuestion, 2000, (question) => {
    if (question) {
      handleSave(question)
    }
  })

  const addQuestion = async () => {
    if (!assignmentId) return

    try {
      const newQuestion = await createQuestion({
        assignmentId,
        question: "",
        content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: [], body: "" },
        answer: {},
      })

      setQuestions((prev) => [...prev, newQuestion as unknown as Question])
      setSelectedQuestionId(newQuestion.id)
    } catch (error) {
      console.error("Failed to create question:", error)
    }
  }

  const updateQuestionField = (questionId: string, updates: Partial<Question>) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          const updated = { ...q, ...updates }
          setEditingQuestion(updated)
          return updated
        }
        return q
      })
    )
  }

  const removeQuestion = async (questionId: string) => {
    try {
      await deleteQuestion({ id: questionId })
      setQuestions((prev) => prev.filter((q) => q.id !== questionId))
      if (selectedQuestionId === questionId) {
        setSelectedQuestionId(null)
      }
    } catch (error) {
      console.error("Failed to delete question:", error)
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
