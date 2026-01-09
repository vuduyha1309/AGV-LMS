"use client"

import {
  QuestionFormSection,
  QuestionListItem,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useQuestionsCardState } from "@/app/hooks/assignment/useQuestionsCardState"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { AssignmentType } from "@prisma/client"

interface QuestionsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function QuestionsCard({ formData, onFormChange }: QuestionsCardProps) {
  const assignmentType = formData.assignmentType
  const isEssay = assignmentType === AssignmentType.ESSAY
  const isQuiz = assignmentType === AssignmentType.QUIZ

  const state = useQuestionsCardState(assignmentType, formData.questions || [])

  const handleAddQuestion = () => {
    const newQuestion = state.addNewQuestion()
    if (newQuestion) {
      const updated = [...state.questions, newQuestion]
      onFormChange("questions", updated)
    }
  }

  const handleRemoveQuestion = (index: number) => {
    state.removeQuestionByIndex(index)
    const updated = state.questions.filter((_, i) => i !== index)
    onFormChange("questions", updated)
  }

  if (!isEssay && !isQuiz) {
    return (
      <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Bài tập">
        <p className="text-gray-500">Vui lòng chọn loại bài tập ở phần Thông tin cơ bản</p>
      </AssignmentFormCard>
    )
  }

  return (
    <div className="space-y-6">
      {state.questions.length > 0 && (
        <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Danh sách câu hỏi">
          <div className="space-y-3">
            {state.questions.map((q, index) => (
              <QuestionListItem
                key={index}
                question={q}
                index={index}
                onRemove={handleRemoveQuestion}
                assignmentType={assignmentType}
              />
            ))}
          </div>
        </AssignmentFormCard>
      )}

      <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.PLUS} title="Thêm câu hỏi">
        <QuestionFormSection
          isEssay={isEssay}
          isQuiz={isQuiz}
          selectedQuizType={state.selectedQuizType}
          questionText={state.questionText}
          contentText={state.contentText}
          fillBlankAnswer={state.fillBlankAnswer}
          quizOptions={state.quizOptions}
          correctAnswers={state.correctAnswers}
          isFormValid={state.isFormValid}
          onQuestionChange={state.setQuestionText}
          onContentChange={state.setContentText}
          onFillBlankAnswerChange={state.setFillBlankAnswer}
          onQuizTypeChange={state.setSelectedQuizType}
          onOptionChange={state.handleOptionChange}
          onAddOption={state.addOption}
          onRemoveOption={state.removeOption}
          onCorrectAnswersChange={state.setCorrectAnswers}
          onAddQuestion={handleAddQuestion}
        />
      </AssignmentFormCard>
    </div>
  )
}
