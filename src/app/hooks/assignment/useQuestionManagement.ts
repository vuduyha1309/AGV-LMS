import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { useState } from "react"

export function useQuestionManagement(initialQuestions: AssignmentQuestion[] = []) {
  const [questions, setQuestions] = useState<AssignmentQuestion[]>(initialQuestions)

  const addQuestion = (newQuestion: AssignmentQuestion) => {
    setQuestions([...questions, newQuestion])
  }

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index))
  }

  return {
    questions,
    addQuestion,
    removeQuestion,
    setQuestions,
  }
}
