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
        })
      } catch (error) {
        console.error("Failed to save question:", error)
      }
    },
    [updateQuestion]
  )

  const addQuestion = useCallback(
    async (assignmentId: string) => {
      if (!assignmentId) return null

      try {
        const newQuestion = await createQuestion({
          assignmentId,
          question: "",
          content: { type: QUESTION_TYPE.SINGLE_CHOICE, options: ["", "", "", ""], body: "" },
          answer: {},
        })
        return newQuestion as unknown as BaseQuizQuestion
      } catch (error) {
        console.error("Failed to create question:", error)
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
        console.error("Failed to delete question:", error)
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
