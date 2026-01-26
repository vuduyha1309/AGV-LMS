"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { StudentQuestionItem } from "@/app/(dashboard)/components/assignment/detail/StudentQuestionItem"
import { ASSIGNMENT_PAGINATION } from "@/lib/constants/assignment.constants"
import { useHandleAnswerQuestions } from "@/lib/hooks/assignment/useHandleAnswerQuestions"
import { usePagination } from "@/lib/hooks/assignment/usePagination"
import { forwardRef } from "react"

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
  }: StudentAssignmentQuestionsCardProps,
  ref
) {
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
    <div ref={ref} className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Bài tập</h2>
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {questions.length} câu hỏi
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4">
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
    </div>
  )
})
