"use client"

import { QuestionItem } from "@/app/(dashboard)/components/assignment/detail/QuestionItem"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"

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

const getSubmittedAnswer = (
  questionId: string,
  submittedAnswers: StudentSubmissionAnswer[]
): unknown => {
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
            submittedFiles={submittedAnswers.find((ans) => ans.questionId === question.id)?.files}
          />
        ))}
      </div>
    </div>
  )
}
