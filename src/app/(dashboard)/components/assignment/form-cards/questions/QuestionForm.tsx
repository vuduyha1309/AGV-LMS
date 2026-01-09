"use client"

import {
  AssignmentInput,
  AssignmentSelect,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"
import { QUIZ_TYPES } from "@/lib/constants"

interface QuestionFormProps {
  isEssay: boolean
  isQuiz: boolean
  selectedQuizType: string
  questionText: string
  contentText: string
  fillBlankAnswer: string
  onQuestionChange: (text: string) => void
  onContentChange: (text: string) => void
  onFillBlankAnswerChange: (text: string) => void
  onQuizTypeChange: (type: string) => void
}

export function QuestionForm({
  isEssay,
  isQuiz,
  selectedQuizType,
  questionText,
  contentText,
  fillBlankAnswer,
  onQuestionChange,
  onContentChange,
  onFillBlankAnswerChange,
  onQuizTypeChange,
}: QuestionFormProps) {
  return (
    <>
      {isQuiz && (
        <div className="w-1/3">
          <AssignmentSelect
            label="Loại quiz"
            options={QUIZ_TYPES}
            value={selectedQuizType}
            onChange={(e) => onQuizTypeChange(e.target.value)}
          />
        </div>
      )}

      <AssignmentTextarea
        label={isEssay ? "Yêu cầu bài tập" : "Câu hỏi"}
        placeholder={
          isEssay
            ? "Ví dụ: Cho đoạn văn dưới đây hãy viết một đoạn văn mô tả vấn đề được nêu"
            : selectedQuizType === "fill-blank"
            ? "Ví dụ: Điền vào chỗ trống: Thủ đô của Việt Nam là ____"
            : "Ví dụ: Chọn đáp án đúng: Thủ đô của Việt Nam là?"
        }
        value={questionText}
        onChange={(e) => onQuestionChange(e.target.value)}
        rows={2}
      />

      {(isEssay || (isQuiz && selectedQuizType === "fill-blank")) && (
        <AssignmentTextarea
          label={isEssay ? "Đoạn văn gốc" : "Nội dung chi tiết"}
          placeholder={isEssay ? "Nhập đoạn văn để học sinh phân tích" : "Nhập nội dung câu hỏi"}
          value={contentText}
          onChange={(e) => onContentChange(e.target.value)}
          rows={4}
        />
      )}

      {isQuiz && selectedQuizType === "fill-blank" && (
        <AssignmentInput
          label="Đáp án (từ/cụm từ cần điền)"
          placeholder="Nhập đáp án"
          value={fillBlankAnswer}
          onChange={(e) => onFillBlankAnswerChange(e.target.value)}
        />
      )}
    </>
  )
}
