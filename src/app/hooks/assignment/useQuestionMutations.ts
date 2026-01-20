import createQuestionMutation from "@/app/(dashboard)/data/mutations/create-question.mutation"
import deleteQuestionMutation from "@/app/(dashboard)/data/mutations/delete-question.mutation"
import updateQuestionMutation from "@/app/(dashboard)/data/mutations/update-question.mutation"
import { QUESTION_TYPE } from "@/lib/constants"
import { BaseQuizQuestion } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { useCallback } from "react"

export function useQuestionMutations() {
  const [createQuestion] = useMutation(createQuestionMutation)
  const [updateQuestion] = useMutation(updateQuestionMutation)
  const [deleteQuestion] = useMutation(deleteQuestionMutation)

  const handleSave = useCallback(
    async (question: BaseQuizQuestion) => {
      try {
        const answerValue = Array.isArray(question.answer)
          ? { values: question.answer }
          : typeof question.answer === "string"
          ? { value: question.answer }
          : undefined

        await updateQuestion({
          id: question.id || "",
          question: question.question,
          content: question.content,
          answer: answerValue,
          order: question.order,
          shouldRequireFileUpload: question.shouldRequireFileUpload,
        })
        return { success: true, error: null }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : "Failed to save question"
        return { success: false, error: errorMessage }
      }
    },
    [updateQuestion]
  )

  const addQuestion = useCallback(
    async (assignmentId: string, order?: number) => {
      if (!assignmentId) return null

      try {
        const newQuestion = await createQuestion({
          assignmentId,
          question: "",
          content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: ["", "", "", ""], body: "" },
          answer: {},
          order,
        })
        return newQuestion as unknown as BaseQuizQuestion
      } catch (error) {
        return null
      }
    },
    [createQuestion]
  )

  const removeQuestion = useCallback(
    async (questionId: string) => {
      try {
        await deleteQuestion({ id: questionId })
        return true
      } catch (error) {
        return false
      }
    },
    [deleteQuestion]
  )

  return {
    handleSave,
    addQuestion,
    removeQuestion,
  }
}
