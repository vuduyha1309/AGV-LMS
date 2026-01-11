"use client"

import {
  AssignmentInput,
  AssignmentTextarea,
} from "@/app/(dashboard)/components/assignment/form-input"

interface QuestionFormProps {
  isFillInBlank: boolean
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
  isFillInBlank,
  questionText,
  contentText,
  fillBlankAnswer,
  onQuestionChange,
  onContentChange,
  onFillBlankAnswerChange,
}: QuestionFormProps) {
  return (
    <>
      {isFillInBlank ? (
        <>
          <AssignmentTextarea
            label="Câu hỏi"
            placeholder="Ví dụ: Điền vào chỗ trống: Thủ đô của Việt Nam là ____"
            value={questionText}
            onChange={(e) => onQuestionChange(e.target.value)}
            rows={2}
          />
          <AssignmentInput
            label="Đáp án (từ/cụm từ cần điền)"
            placeholder="Nhập đáp án"
            value={fillBlankAnswer}
            onChange={(e) => onFillBlankAnswerChange(e.target.value)}
          />
        </>
      ) : (
        <AssignmentTextarea
          label="Nội dung câu hỏi"
          placeholder="Nhập nội dung câu hỏi"
          value={contentText}
          onChange={(e) => onContentChange(e.target.value)}
          rows={4}
        />
      )}
    </>
  )
}
