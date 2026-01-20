"use client"

import {
  DisplayFillBlank,
  DisplaySingleChoice,
} from "@/app/(dashboard)/components/assignment/detail/DisplayQuestion"
import { QUESTION_TYPE } from "@/lib/constants/options.constants"

interface Question {
  id: string
  question: string | null
  content: unknown
  answer: unknown
  shouldRequireFileUpload?: boolean
}

interface TeacherAssignmentQuestionsCardProps {
  questions: Question[]
}

export function TeacherAssignmentQuestionsCard({ questions }: TeacherAssignmentQuestionsCardProps) {
  if (!questions || questions.length === 0) {
    return null
  }

  const getQuestionType = (content: unknown): string | null => {
    if (typeof content === "object" && content !== null && "type" in content) {
      return (content as { type?: string }).type || null
    }
    return null
  }

  return (
    <div className="bg-background rounded-[22px] p-6 border border-border space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Câu hỏi</h2>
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
                      content={
                        contentObj as {
                          type?: string
                          options?: string[]
                          body?: string
                        }
                      }
                      question={question.question}
                      questionId={question.id}
                      isTeacherView={true}
                      correctAnswer={question.answer}
                    />
                  ) : questionType === QUESTION_TYPE.FILL_BLANK ? (
                    <div className="space-y-3">
                      <DisplayFillBlank
                        content={
                          contentObj as {
                            type?: string
                            options?: string[]
                            body?: string
                          }
                        }
                        question={question.question}
                        questionId={question.id}
                        isTeacherView={true}
                        correctAnswer={question.answer}
                        shouldRequireFileUpload={question.shouldRequireFileUpload}
                      />
                    </div>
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
