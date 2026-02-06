import {
  AnswerValue,
  DisplaySingleChoiceContent,
} from "@/app/(dashboard)/components/assignment/detail/DisplaySingleChoice"

export const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}
export const extractAnswerValue = (answer: unknown): string | null => {
  if (typeof answer === "object" && answer !== null) {
    // Handle { value: "..." } format
    if ("value" in answer) {
      return (answer as AnswerValue).value
    }
    // Handle { answer: "..." } format (from initialAnswers)
    if ("answer" in answer) {
      const answerObj = answer as { answer: unknown }
      return answerObj.answer as string | null
    }
  }
  return answer as string | null
}
export const extractOptions = (content: DisplaySingleChoiceContent | null): string[] => {
  let options: string[] = []

  if (content && typeof content === "object" && "options" in content) {
    const opts = content.options

    if (Array.isArray(opts)) {
      options = opts.filter((opt): opt is string => typeof opt === "string")
    } else if (typeof opts === "object" && opts !== null) {
      // Convert object to array: { A: "...", B: "..." } => ["...", "...", ...]
      options = Object.values(opts).filter((opt): opt is string => typeof opt === "string")
    }
  }

  return options
}
