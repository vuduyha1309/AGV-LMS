"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail/PaginationControls"
import { StudentQuestionItem } from "@/app/(dashboard)/components/assignment/detail/StudentQuestionItem"
import { ASSIGNMENT_PAGINATION } from "@/lib/constants/assignment.constants"
import { usePagination } from "@/lib/hooks/assignment/usePagination"
import { forwardRef, useEffect, useRef } from "react"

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
  const answersRef = useRef<Map<string, unknown>>(new Map())
  const filesRef = useRef<Map<string, File[]>>(new Map())
  const lastInitialAnswersRef = useRef<string>("")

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

  useEffect(() => {
    if (initialAnswers && initialAnswers.length > 0) {
      const currentDataString = JSON.stringify(initialAnswers)

      // Only update if data changed
      if (currentDataString !== lastInitialAnswersRef.current) {
        lastInitialAnswersRef.current = currentDataString
        answersRef.current.clear()
        for (const { questionId, answer } of initialAnswers) {
          answersRef.current.set(questionId, answer)
        }
      }
    }
  }, [initialAnswers])

  if (!questions || questions.length === 0) {
    return null
  }

  const handleAnswerChange = (questionId: string, answer: unknown) => {
    answersRef.current.set(questionId, answer)
    if (onAnswersChange) {
      const answers = Array.from(answersRef.current.entries()).map(([questionId, answer]) => ({
        questionId,
        answer,
      }))
      onAnswersChange(answers)
    }
  }

  const getAnswers = () => {
    return Array.from(answersRef.current.entries()).map(([questionId, answer]) => ({
      questionId,
      answer,
    }))
  }

  const handleFileChange = (questionId: string, files: File[]) => {
    filesRef.current.set(questionId, files)
    if (onFilesChange) {
      const allFiles = Array.from(filesRef.current.entries()).map(([questionId, files]) => ({
        questionId,
        files,
      }))
      onFilesChange(allFiles)
    }
  }

  const getFiles = () => {
    return Array.from(filesRef.current.entries()).map(([questionId, files]) => ({
      questionId,
      files,
    }))
  }

  // Expose functions via window (will be called from parent)
  if (typeof window !== "undefined") {
    const windowObj = window as {
      getAnswers?: typeof getAnswers
      getFiles?: typeof getFiles
    }
    windowObj.getAnswers = getAnswers
    windowObj.getFiles = getFiles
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
