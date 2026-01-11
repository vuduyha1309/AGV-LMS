import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { useEffect, useState } from "react"

export function useQuestionManagement(initialQuestions: AssignmentQuestion[] = []) {
  const [questions, setQuestions] = useState<AssignmentQuestion[]>(initialQuestions)

  useEffect(() => {
    if (initialQuestions && initialQuestions.length > 0) {
      setQuestions(initialQuestions)
    }
  }, [initialQuestions])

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
