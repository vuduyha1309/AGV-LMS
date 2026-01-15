"use client"

import { QuestionItem } from "@/app/(dashboard)/components/assignment/detail/QuestionItem"

interface SubmittedAnswer {
  questionId: string
  answer: unknown
}

interface Question {
  id: string
  question: string | null
  content: unknown
}

interface StudentAssignmentReviewCardProps {
  questions: Question[]
  submittedAnswers: SubmittedAnswer[]
}

const getSubmittedAnswer = (questionId: string, submittedAnswers: SubmittedAnswer[]): unknown => {
  return submittedAnswers.find((ans) => ans.questionId === questionId)?.answer
}

export function StudentAssignmentReviewCard({
  questions,
  submittedAnswers,
}: StudentAssignmentReviewCardProps) {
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
      <div className="space-y-4">
        {questions.map((question, index) => (
          <QuestionItem
            key={question.id}
            index={index}
            question={question}
            submittedAnswer={getSubmittedAnswer(question.id, submittedAnswers)}
          />
        ))}
      </div>
    </div>
  )
}
