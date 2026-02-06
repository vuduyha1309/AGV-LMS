"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { StudentQuestionItem } from "@/app/(dashboard)/components/assignment/detail/StudentQuestionItem"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { EmptyState } from "@/components/shared/empty-state"
import { ANSWER_DISPLAY_COLORS, ASSIGNMENT_PAGINATION } from "@/lib/constants"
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
  submittedAnswers?: StudentSubmissionAnswer[]
  submissionId?: string
  assignmentId?: string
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
    submittedAnswers,

    submissionId,
    assignmentId,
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
    return <EmptyState variant="assignment" title="Chưa có câu hỏi nào" size="sm" />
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
          const initialAnswer = initialAnswers?.find((ans) => ans.questionId === question.id)
          // When editing (canDoAssignment), initialAnswer has the draft with files
          // When reviewing (!canDoAssignment), use submittedAnswers for files
          const answer =
            initialAnswer || submittedAnswers?.find((ans) => ans.questionId === question.id)
          const questionNumber =
            (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + index + 1
          return (
            <StudentQuestionItem
              key={question.id}
              question={question}
              index={questionNumber}
              onAnswerChange={handleAnswerChange}
              onFileChange={handleFileChange}
              submittedAnswer={answer}
              submissionId={submissionId}
              assignmentId={assignmentId}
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
