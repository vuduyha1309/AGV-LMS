"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { QuestionItem } from "@/app/(dashboard)/components/assignment/detail/QuestionItem"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { ASSIGNMENT_PAGINATION } from "@/lib/constants/assignment.constants"
import { usePagination } from "@/lib/hooks/assignment/usePagination"

interface Question {
  id: string
  question: string | null
  content: unknown
  shouldRequireFileUpload?: boolean
}

interface StudentAssignmentReviewCardProps {
  questions: Question[]
  submittedAnswers: StudentSubmissionAnswer[]
}

export function StudentAssignmentReviewCard({
  questions,
  submittedAnswers,
}: StudentAssignmentReviewCardProps) {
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
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Bài làm của bạn</h2>
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {questions.length} câu hỏi
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {paginatedQuestions.map((question, index) => {
          const answer = submittedAnswers.find((ans) => ans.questionId === question.id)
          const questionNumber =
            (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + index

          return (
            <QuestionItem
              key={question.id}
              index={questionNumber}
              question={question}
              submittedAnswer={answer?.answer}
              submittedFiles={answer?.files}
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
}
