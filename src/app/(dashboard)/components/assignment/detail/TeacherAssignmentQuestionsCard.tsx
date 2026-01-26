"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { QuestionCard } from "@/app/(dashboard)/components/assignment/detail/QuestionCard"
import { ASSIGNMENT_PAGINATION } from "@/lib/constants/assignment.constants"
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
    return null
  }
  const getQuestionIndex = (idx: number) =>
    (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + idx + 1

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Câu hỏi</h2>
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {questions.length} câu hỏi
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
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
