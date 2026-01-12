import { QUESTION_TYPE } from "@/lib/constants"
import { useState } from "react"

export function useQuizOptions() {
  const [selectedQuizType, setSelectedQuizType] = useState(QUESTION_TYPE.SINGLE_CHOICE)
  const [quizOptions, setQuizOptions] = useState<string[]>(["", ""])
  const [correctAnswers, setCorrectAnswers] = useState<string | string[]>("")

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...quizOptions]
    newOptions[index] = value
    setQuizOptions(newOptions)
  }

  const addOption = () => {
    setQuizOptions([...quizOptions, ""])
  }

  const removeOption = (index: number) => {
    setQuizOptions(quizOptions.filter((_, i) => i !== index))
  }

  const resetOptions = () => {
    setQuizOptions(["", ""])
    setCorrectAnswers("")
    setSelectedQuizType(QUESTION_TYPE.SINGLE_CHOICE)
  }

  const getCorrectAnswerDisplay = () => {
    if (selectedQuizType === QUESTION_TYPE.SINGLE_CHOICE && typeof correctAnswers === "string") {
      return String.fromCharCode(65 + quizOptions.indexOf(correctAnswers))
    }
    return ""
  }

  return {
    selectedQuizType,
    setSelectedQuizType,
    quizOptions,
    correctAnswers,
    setCorrectAnswers,
    handleOptionChange,
    addOption,
    removeOption,
    resetOptions,
    getCorrectAnswerDisplay,
  }
}
