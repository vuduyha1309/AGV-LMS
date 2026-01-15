"use client"

import { GradingQuestionItem } from "@/app/(dashboard)/components/assignment/grading/GradingQuestionItem"

interface SubmissionAnswer {
  assignmentQuestionId: string
  answer: unknown
}

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
}

interface GradingReviewCardProps {
  questions: Question[]
  submittedAnswers: SubmissionAnswer[]
}

const getSubmittedAnswer = (questionId: string, submittedAnswers: SubmissionAnswer[]): unknown => {
  return submittedAnswers.find((ans) => ans.assignmentQuestionId === questionId)?.answer
}

export function GradingReviewCard({ questions, submittedAnswers }: GradingReviewCardProps) {
  if (!questions || questions.length === 0) {
    return null
  }

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Bài nộp của sinh viên</h2>
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {questions.length} câu hỏi
        </span>
      </div>
      <div className="space-y-4">
        {questions.map((question, index) => (
          <GradingQuestionItem
            key={question.id}
            index={index}
            question={question}
            submittedAnswer={getSubmittedAnswer(question.id, submittedAnswers)}
            correctAnswer={question.answer}
          />
        ))}
      </div>
    </div>
  )
}
