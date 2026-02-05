"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { StudentQuestionItem } from "@/app/(dashboard)/components/assignment/detail/StudentQuestionItem"
import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { ANSWER_DISPLAY_COLORS, ASSIGNMENT_PAGINATION } from "@/lib/constants"
import { useHandleAnswerQuestions } from "@/lib/hooks/assignment/useHandleAnswerQuestions"
import { usePagination } from "@/lib/hooks/assignment/usePagination"
import { forwardRef, useState } from "react"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}

interface StudentAssignmentQuestionsCardProps {
  questions: Question[]
  onAnswersChange?: (answers: { questionId: string; answer: unknown }[]) => void
  onFilesChange?: (files: { questionId: string; files: File[] }[]) => void
  initialAnswers?: { questionId: string; answer: unknown }[]
  onValidationError?: (message: string) => void
}

export const StudentAssignmentQuestionsCard = forwardRef<
  HTMLDivElement,
  StudentAssignmentQuestionsCardProps
>(function StudentAssignmentQuestionsCard(
  {
    questions,
    onAnswersChange,
    onFilesChange,
    initialAnswers,
    onValidationError,
  }: StudentAssignmentQuestionsCardProps,
  ref
) {
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleValidationError = (message: string) => {
    setErrorMessage(message)
    setShowErrorDialog(true)
    onValidationError?.(message)
  }

  const { handleAnswerChange, handleFileChange } = useHandleAnswerQuestions({
    initialAnswers,
    onAnswersChange,
    onFilesChange,
  })

  const {
    currentPage,
    totalPages,
    paginatedItems: paginatedQuestions,
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage,
    canGoToNextPage,
  } = usePagination({
    items: questions,
    itemsPerPage: ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE,
  })

  if (!questions || questions.length === 0) {
    return null
  }

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Bài tập</h2>
        <span
          className={`inline-block px-3 py-1 text-sm font-medium ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.text} ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.bg} rounded-full`}
        >
          {questions.length} câu hỏi
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {paginatedQuestions.map((question, index) => {
          const submittedAnswer = initialAnswers?.find(
            (ans) => ans.questionId === question.id
          )?.answer
          const questionNumber =
            (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + index + 1
          return (
            <StudentQuestionItem
              key={question.id}
              question={question}
              index={questionNumber}
              onAnswerChange={handleAnswerChange}
              onFileChange={handleFileChange}
              submittedAnswer={submittedAnswer}
              onValidationError={handleValidationError}
            />
          )
        })}
      </div>
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        canGoToPreviousPage={canGoToPreviousPage}
        canGoToNextPage={canGoToNextPage}
        onGoToPage={goToPage}
        onPreviousPage={goToPreviousPage}
        onNextPage={goToNextPage}
      />
      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage}
      />
    </div>
  )
})
