"use client"

import { QuestionForm, QuizOptions } from "@/app/(dashboard)/components/assignment/form-cards"
import { QUESTION_TYPE } from "@/lib/constants"
interface QuestionFormSectionProps {
  isFillInBlank: boolean
  isQuiz: boolean
  selectedQuizType: string
  questionText: string
  contentText: string
  fillBlankAnswer: string
  quizOptions: string[]
  correctAnswers: string | string[]
  isFormValid: boolean
  onQuestionChange: (text: string) => void
  onContentChange: (text: string) => void
  onFillBlankAnswerChange: (text: string) => void
  onQuizTypeChange: (type: string) => void
  onOptionChange: (index: number, value: string) => void
  onAddOption: () => void
  onRemoveOption: (index: number) => void
  onCorrectAnswersChange: (answers: string | string[]) => void
  onAddQuestion: () => void
}

export function QuestionFormSection({
  isFillInBlank,
  isQuiz,
  selectedQuizType,
  questionText,
  contentText,
  fillBlankAnswer,
  quizOptions,
  correctAnswers,
  isFormValid,
  onQuestionChange,
  onContentChange,
  onFillBlankAnswerChange,
  onQuizTypeChange,
  onOptionChange,
  onAddOption,
  onRemoveOption,
  onCorrectAnswersChange,
  onAddQuestion,
}: QuestionFormSectionProps) {
  return (
    <div className="space-y-4">
      <QuestionForm
        isFillInBlank={isFillInBlank}
        isQuiz={isQuiz}
        selectedQuizType={selectedQuizType}
        questionText={questionText}
        contentText={contentText}
        fillBlankAnswer={fillBlankAnswer}
        onQuestionChange={onQuestionChange}
        onContentChange={onContentChange}
        onFillBlankAnswerChange={onFillBlankAnswerChange}
        onQuizTypeChange={onQuizTypeChange}
      />

      {isQuiz && selectedQuizType !== QUESTION_TYPE.FILL_BLANK && (
        <QuizOptions
          selectedQuizType={selectedQuizType}
          quizOptions={quizOptions}
          correctAnswers={correctAnswers}
          onOptionChange={onOptionChange}
          onAddOption={onAddOption}
          onRemoveOption={onRemoveOption}
          onCorrectAnswersChange={onCorrectAnswersChange}
        />
      )}

      <button
        onClick={onAddQuestion}
        disabled={!isFormValid}
        className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors"
      >
        Thêm câu hỏi
      </button>
    </div>
  )
}
