"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"

interface AssignmentQuestionsViewProps {
  questions: AssignmentDetail["questions"]
}

export function AssignmentQuestionsView({ questions = [] }: AssignmentQuestionsViewProps) {
  if (questions.length === 0) {
    return (
      <div className="bg-background rounded-[22px] p-6 border border-border text-center text-muted-foreground">
        Chưa có câu hỏi
      </div>
    )
  }

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-6">
      {questions.map((question, index) => (
        <div key={question.id} className="space-y-3">
          <div className="flex items-start gap-3">
            <span className="font-bold text-foreground">Câu {index + 1}:</span>
            <p className="text-foreground flex-1">{question.question}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
