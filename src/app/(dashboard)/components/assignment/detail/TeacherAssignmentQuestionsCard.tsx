"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { QuestionCard } from "@/app/(dashboard)/components/assignment/detail/QuestionCard"
import { EmptyState } from "@/components/shared/empty-state"
import { ANSWER_DISPLAY_COLORS, ASSIGNMENT_PAGINATION } from "@/lib/constants"
import { usePagination } from "@/lib/hooks/assignment/usePagination"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}

interface TeacherAssignmentQuestionsCardProps {
  questions: Question[]
}

export function TeacherAssignmentQuestionsCard({ questions }: TeacherAssignmentQuestionsCardProps) {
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
    return <EmptyState variant="assignment" title="Chưa có câu hỏi nào" size="sm" />
  }
  const getQuestionIndex = (idx: number) =>
    (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + idx + 1

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Câu hỏi</h2>
        <span
          className={`inline-block px-3 py-1 text-sm font-medium ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.text} ${ANSWER_DISPLAY_COLORS.SUBMITTED_ANSWER.bg} rounded-full`}
        >
          {questions.length} câu hỏi
        </span>
      </div>

      <div className="space-y-2">
        {paginatedQuestions.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            questionNumber={getQuestionIndex(index)}
          />
        ))}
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
}
