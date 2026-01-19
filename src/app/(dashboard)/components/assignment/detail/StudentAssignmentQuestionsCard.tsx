"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail/DisplayQuestion"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"
import { useRef } from "react"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
}

interface DisplayQuestionProps {
  content: {
    type?: string
    options?: string[]
    body?: string
  } | null
  question: string | null
}

interface StudentAssignmentQuestionsCardProps {
  questions: Question[]
  onAnswersChange?: (answers: { questionId: string; answer: unknown }[]) => void
}

export function StudentAssignmentQuestionsCard({
  questions,
  onAnswersChange,
}: StudentAssignmentQuestionsCardProps) {
  const answersRef = useRef<Map<string, unknown>>(new Map())

  if (!questions || questions.length === 0) {
    return null
  }

  const getQuestionType = (content: unknown): string | null => {
    if (typeof content === "object" && content !== null && "type" in content) {
      return (content as { type?: string }).type || null
    }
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

  // Expose getAnswers function via window (will be called from parent)
  if (typeof window !== "undefined") {
    const windowObj = window as { getAnswers?: typeof getAnswers }
    windowObj.getAnswers = getAnswers
  }

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Bài tập</h2>
        <span className="inline-block px-3 py-1 text-sm font-medium text-blue-700 bg-blue-50 rounded-full">
          {questions.length} câu hỏi
        </span>
      </div>
      <div className="space-y-4">
        {questions.map((question, index) => {
          const questionType = getQuestionType(question.content)
          const contentObj = typeof question.content === "object" ? question.content : null

          return (
            <div
              key={question.id}
              className="p-5 border border-gray-200 rounded-lg bg-white space-y-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-primary-blue text-white rounded-full text-sm font-bold">
                  {index + 1}
                </span>
                <div className="flex-1 w-full">
                  {questionType === QUESTION_TYPE.SINGLE_CHOICE ? (
                    <DisplaySingleChoice
                      content={contentObj as DisplayQuestionProps["content"]}
                      question={question.question}
                      questionId={question.id}
                      onAnswerChange={(answer) => handleAnswerChange(question.id, answer)}
                    />
                  ) : questionType === QUESTION_TYPE.FILL_BLANK ? (
                    <DisplayFillBlank
                      content={contentObj as DisplayQuestionProps["content"]}
                      question={question.question}
                      questionId={question.id}
                      onAnswerChange={(answer) => handleAnswerChange(question.id, answer)}
                    />
                  ) : (
                    <div>
                      {question.question && (
                        <p className="font-medium text-gray-900">{question.question}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
