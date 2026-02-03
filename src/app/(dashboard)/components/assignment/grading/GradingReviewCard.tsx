"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail"
import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { FileList } from "@/app/(dashboard)/components/assignment/grading/FileList"
import { ASSIGNMENT_PAGINATION, QUESTION_TYPE } from "@/lib/constants"
import { usePagination } from "@/lib/hooks/assignment/usePagination"

interface GradingReviewCardProps {
  questions: {
    id: string
    question: string | null
    content: unknown
    answer: unknown
    shouldRequireFileUpload?: boolean
  }[]
  submittedAnswers: {
    questionId: string
    answer: unknown
    files?: {
      id: string
      fileName: string
      objectKey: string
      fileSize: number | null
      fileType: string | null
    }[]
  }[]
}

const getQuestionType = (content: unknown): string | null => {
  if (typeof content === "object" && content !== null && "type" in content) {
    return (content as { type?: string }).type || null
  }
  return null
}

export function GradingReviewCard({ questions, submittedAnswers }: GradingReviewCardProps) {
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
    <div className="bg-background rounded-[22px] p-4 sm:p-6 border border-border space-y-4 sm:space-y-6">
      <div className="grid grid-cols-1 gap-4">
        {paginatedQuestions.map((question, index) => {
          const questionNumber =
            (currentPage - 1) * ASSIGNMENT_PAGINATION.QUESTIONS_PER_PAGE + index + 1
          const questionType = getQuestionType(question.content)
          const contentObj = typeof question.content === "object" ? question.content : null
          const submittedAnswer = submittedAnswers.find((ans) => ans.questionId === question.id)

          return (
            <div
              key={question.id}
              className="p-4 border border-gray-200 rounded-[22px] bg-white space-y-4"
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center border-2 border-gray-400 rounded-full text-sm font-semibold text-gray-700">
                  {questionNumber}
                </span>
                <div className="flex-1 w-full">
                  {questionType === QUESTION_TYPE.SINGLE_CHOICE ? (
                    <DisplaySingleChoice
                      content={
                        contentObj as {
                          type?: string
                          options?: string[]
                        }
                      }
                      question={question.question}
                      onAnswerChange={(_answer: unknown) => undefined}
                      isTeacherView={true}
                      correctAnswer={question.answer}
                      submittedAnswer={submittedAnswer?.answer}
                    />
                  ) : questionType === QUESTION_TYPE.FILL_BLANK ? (
                    <div className="space-y-3">
                      <DisplayFillBlank
                        question={question.question}
                        isTeacherView={true}
                        correctAnswer={question.answer}
                        submittedAnswer={submittedAnswer?.answer}
                      />
                    </div>
                  ) : (
                    <div>
                      {question.question && (
                        <p className="font-medium text-gray-900">{question.question}</p>
                      )}
                    </div>
                  )}

                  <FileList files={submittedAnswer?.files || []} />
                </div>
              </div>
            </div>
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
