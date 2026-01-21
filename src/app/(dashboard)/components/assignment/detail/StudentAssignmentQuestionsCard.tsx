"use client"

import { StudentQuestionItem } from "@/app/(dashboard)/components/assignment/detail/StudentQuestionItem"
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

  // Load initial answers when they become available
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
      <div className="space-y-4">
        {questions.map((question, index) => {
          const submittedAnswer = initialAnswers?.find(
            (ans) => ans.questionId === question.id
          )?.answer
          return (
            <StudentQuestionItem
              key={question.id}
              question={question}
              index={index + 1}
              onAnswerChange={handleAnswerChange}
              onFileChange={handleFileChange}
              submittedAnswer={submittedAnswer}
            />
          )
        })}
      </div>
    </div>
  )
})
