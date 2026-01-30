import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { BaseQuizQuestion, type Question, type QuestionContent } from "@/lib/types/assignment.types"
import { useCallback } from "react"

interface UseQuestionTypeFormProps {
  question: BaseQuizQuestion
  onUpdate: (updates: Partial<BaseQuizQuestion>) => void
}

export function useQuestionTypeForm({ onUpdate }: UseQuestionTypeFormProps) {
  const handleFormUpdate = useCallback(
    (
      updates:
        | Partial<BaseQuizQuestion>
        | Partial<Question>
        | Partial<{
            question?: string
            content?: QuestionContent
            answer?: string | string[] | null | Record<string, unknown>
          }>
    ) => {
      const baseUpdates: Partial<BaseQuizQuestion> = {}
      if ("question" in updates && updates.question !== undefined)
        baseUpdates.question = updates.question
      if ("content" in updates && updates.content !== undefined) {
        const cont = updates.content as QuestionContent
        baseUpdates.content = {
          type: cont.type as typeof QUESTION_TYPE.SINGLE_CHOICE | typeof QUESTION_TYPE.FILL_BLANK,
          options: cont.options || [],
        }
      }
      if ("answer" in updates) {
        const ans = updates.answer
        if (typeof ans === "string" || Array.isArray(ans) || ans === null || ans === undefined) {
          baseUpdates.answer = ans
        } else if (typeof ans === "object" && ans !== null) {
          if ("text" in ans) {
            baseUpdates.answer = (ans as { text: string }).text || null
          } else if ("value" in ans && "index" in ans) {
            baseUpdates.answer = {
              value: (ans as { value: string; index: number }).value || "",
              index: (ans as { value: string; index: number }).index,
            }
          }
        }
      }
      onUpdate(baseUpdates)
    },
    [onUpdate]
  )

  return handleFormUpdate as (updates: Partial<BaseQuizQuestion> | Partial<Question>) => void
}
