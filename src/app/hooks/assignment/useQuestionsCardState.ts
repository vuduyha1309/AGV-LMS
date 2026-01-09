import { useQuestionBuilder } from "@/app/hooks/assignment/useQuestionBuilder"
import { useQuestionForm } from "@/app/hooks/assignment/useQuestionForm"
import { useQuestionManagement } from "@/app/hooks/assignment/useQuestionManagement"
import { useQuizOptions } from "@/app/hooks/assignment/useQuizOptions"
import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { AssignmentType } from "@prisma/client"

export function useQuestionsCardState(
  assignmentType: AssignmentType,
  initialQuestions: AssignmentQuestion[]
) {
  const { questions, addQuestion, removeQuestion } = useQuestionManagement(initialQuestions)

  const {
    selectedQuizType,
    setSelectedQuizType,
    quizOptions,
    correctAnswers,
    setCorrectAnswers,
    handleOptionChange,
    addOption,
    removeOption,
    resetOptions,
  } = useQuizOptions()

  const {
    questionText,
    setQuestionText,
    contentText,
    setContentText,
    fillBlankAnswer,
    setFillBlankAnswer,
    resetForm: resetFormFields,
    isFormValid,
  } = useQuestionForm()

  const { buildQuestion } = useQuestionBuilder(
    assignmentType,
    selectedQuizType,
    questionText,
    contentText,
    quizOptions,
    correctAnswers,
    fillBlankAnswer
  )

  const addNewQuestion = () => {
    if (!isFormValid) return null

    const newQuestion = buildQuestion()
    if (newQuestion) {
      addQuestion(newQuestion)
      resetFormFields()
      resetOptions()
      return newQuestion
    }
    return null
  }

  const removeQuestionByIndex = (index: number) => {
    removeQuestion(index)
  }

  return {
    questions,
    selectedQuizType,
    setSelectedQuizType,
    quizOptions,
    correctAnswers,
    setCorrectAnswers,
    handleOptionChange,
    addOption,
    removeOption,
    questionText,
    setQuestionText,
    contentText,
    setContentText,
    fillBlankAnswer,
    setFillBlankAnswer,
    isFormValid,
    addNewQuestion,
    removeQuestionByIndex,
  }
}
