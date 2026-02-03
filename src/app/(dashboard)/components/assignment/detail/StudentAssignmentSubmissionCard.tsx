"use client"

import { useState } from "react"

interface SubmittedAnswer {
  questionId: string
  answer: unknown
}

interface Question {
  id: string
  order?: number | null
  title?: string
}

interface StudentAssignmentSubmissionCardProps {
  onSubmit?: (notes: string) => Promise<void>
  isLoading?: boolean
  questions?: Question[]
  submittedAnswers?: SubmittedAnswer[]
  answers?: SubmittedAnswer[]
}

export function StudentAssignmentSubmissionCard({
  onSubmit,
  isLoading = false,
  questions = [],
  answers = [],
}: StudentAssignmentSubmissionCardProps) {
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const getUnansweredQuestionIndices = (): number[] => {
    return questions
      .map((question, index) => {
        const currentAnswer = answers.find((a) => a.questionId === question.id)

        if (!currentAnswer) return index + 1

        const { answer } = currentAnswer

        if (typeof answer === "string") {
          const isEmpty = answer.trim() === ""
          return isEmpty ? index + 1 : -1
        }

        if (Array.isArray(answer)) {
          const isEmpty = answer.length === 0
          return isEmpty ? index + 1 : -1
        }

        if (answer !== null && typeof answer === "object") {
          const isEmpty = Object.keys(answer).length === 0
          return isEmpty ? index + 1 : -1
        }

        return -1
      })
      .filter((index) => index !== -1)
  }

  const handleSubmit = async () => {
    if (isSubmitting || !onSubmit) return

    const unansweredIndices = getUnansweredQuestionIndices()

    if (unansweredIndices.length > 0) {
      const questionNumbers = unansweredIndices.join(", ")

      const confirmed = window.confirm(
        `Còn câu ${questionNumbers} chưa làm, bạn có muốn tiếp tục nộp bài không?`
      )

      if (!confirmed) return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(notes)
      setNotes("")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      <div className="flex justify-end gap-3">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isLoading}
          className="px-6 py-2 bg-primary-blue text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting || isLoading ? "Đang nộp..." : "Nộp bài"}
        </button>
      </div>
    </div>
  )
}
