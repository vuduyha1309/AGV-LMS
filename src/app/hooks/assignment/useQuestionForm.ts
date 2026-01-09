import { useState } from "react"

export function useQuestionForm() {
  const [questionText, setQuestionText] = useState("")
  const [contentText, setContentText] = useState("")
  const [fillBlankAnswer, setFillBlankAnswer] = useState("")

  const resetForm = () => {
    setQuestionText("")
    setContentText("")
    setFillBlankAnswer("")
  }

  const isFormValid = questionText.trim().length > 0

  return {
    questionText,
    setQuestionText,
    contentText,
    setContentText,
    fillBlankAnswer,
    setFillBlankAnswer,
    resetForm,
    isFormValid,
  }
}
