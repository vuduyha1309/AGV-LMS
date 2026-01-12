import {
  useQuestionForm,
  useQuestionManagement,
  useQuestionsCache,
  useQuestionValidation,
  useQuizOptions,
} from "@/app/hooks/assignment/"
import type { AssignmentQuestion as AppAssignmentQuestion } from "@/lib/types/assignment.types"
import { AssignmentQuestion, AssignmentType } from "@prisma/client"

export function useQuestionsCardState(
  assignmentType: AssignmentType,
  initialQuestions: (AssignmentQuestion | AppAssignmentQuestion)[]
) {
  const { clearCache, useSyncCache } = useQuestionsCache()

  const { questions, addQuestion, removeQuestion, setQuestions } = useQuestionManagement(
    initialQuestions as AppAssignmentQuestion[]
  )

  useSyncCache(assignmentType, questions, setQuestions)

  const {
    questionText,
    setQuestionText,
    contentText,
    setContentText,
    fillBlankAnswer,
    setFillBlankAnswer,
    resetForm: resetFormFields,
    isFormValid,
    buildQuestion,
  } = useQuestionForm(assignmentType)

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

  const isQuizFormValid = useQuestionValidation(
    assignmentType,
    contentText,
    quizOptions,
    correctAnswers,
    isFormValid
  )

  const addNewQuestion = () => {
    if (!isQuizFormValid) return null

    const newQuestion = buildQuestion(selectedQuizType, quizOptions, correctAnswers)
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

  const clearQuestionsCache = () => {
    clearCache()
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
    isFormValid: isQuizFormValid,
    addNewQuestion,
    removeQuestionByIndex,
    clearQuestionsCache,
  }
}
