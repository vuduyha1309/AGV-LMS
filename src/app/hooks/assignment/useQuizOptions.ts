import { QUESTION_TYPE } from "@/lib/constants"
import { useState } from "react"

export function useQuizOptions() {
  const [selectedQuizType, setSelectedQuizType] = useState(QUESTION_TYPE.MULTIPLE_CHOICE)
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
    setSelectedQuizType(QUESTION_TYPE.MULTIPLE_CHOICE)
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
  }
}
