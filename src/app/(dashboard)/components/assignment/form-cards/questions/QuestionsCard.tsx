// "use client"

// import {
//   QuestionFormSection,
//   QuestionListItem,
// } from "@/app/(dashboard)/components/assignment/form-cards"
// import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input"
// import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
// import { useQuestionsCardState } from "@/app/hooks/assignment/useQuestionsCardState"
// import { ASSIGNMENT_PAGE_ICONS, QUESTION_TYPE } from "@/lib/constants"
// import { AssignmentType } from "@prisma/client"

// interface QuestionsCardProps {
//   formData: FormData
//   onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
// }

// export function QuestionsCard({ formData, onFormChange }: QuestionsCardProps) {
//   const assignmentType = formData.assignmentType
//   const isFillInBlank = assignmentType === AssignmentType.FILL_IN_BLANK
//   // const isQuiz = assignmentType === AssignmentType.QUIZ
//   const isQuiz = false

//   const state = useQuestionsCardState(assignmentType, formData.questions || [])

//   const currentTypeQuestions = state.questions.filter((q) => {
//     if (isFillInBlank) {
//       return q.type === QUESTION_TYPE.FILL_BLANK
//     }
//     // if (isQuiz) {
//     //   return q.type === QUESTION_TYPE.SINGLE_CHOICE
//     // }
//     return false
//   })

//   const handleRemoveQuestion = (index: number) => {
//     const actualIndex = state.questions.findIndex((q) => q === currentTypeQuestions[index])
//     if (actualIndex >= 0) {
//       const updated = state.questions.filter((_, i) => i !== actualIndex)
//       state.removeQuestionByIndex(actualIndex)
//       const filteredQuestions = updated.filter((q) => {
//         if (isFillInBlank) return q.type === QUESTION_TYPE.FILL_BLANK
//         // if (isQuiz) return q.type === QUESTION_TYPE.SINGLE_CHOICE
//         return false
//       })
//       onFormChange("questions", filteredQuestions)
//     }
//   }

//   const handleAddQuestion = () => {
//     const newQuestion = state.addNewQuestion()
//     if (newQuestion) {
//       const updated = [...state.questions, newQuestion]
//       const filteredQuestions = updated.filter((q) => {
//         if (isFillInBlank) return q.type === QUESTION_TYPE.FILL_BLANK
//         // if (isQuiz) return q.type === QUESTION_TYPE.SINGLE_CHOICE
//         return false
//       })
//       onFormChange("questions", filteredQuestions)
//     }
//   }

//   return (
//     <div className="space-y-6">
//       {currentTypeQuestions.length > 0 && (
//         <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.FILE_TEXT} title="Danh sách câu hỏi">
//           <div className="space-y-3">
//             {currentTypeQuestions.map((q, index) => (
//               <QuestionListItem
//                 key={index}
//                 question={q}
//                 index={index}
//                 onRemove={handleRemoveQuestion}
//                 assignmentType={assignmentType}
//               />
//             ))}
//           </div>
//         </AssignmentFormCard>
//       )}

//       <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.PLUS} title="Thêm câu hỏi">
//         <QuestionFormSection
//           isFillInBlank={isFillInBlank}
//           isQuiz={isQuiz}
//           selectedQuizType={state.selectedQuizType}
//           questionText={state.questionText}
//           contentText={state.contentText}
//           fillBlankAnswer={state.fillBlankAnswer}
//           quizOptions={state.quizOptions}
//           correctAnswers={state.correctAnswers}
//           isFormValid={state.isFormValid}
//           onQuestionChange={state.setQuestionText}
//           onContentChange={state.setContentText}
//           onFillBlankAnswerChange={state.setFillBlankAnswer}
//           onQuizTypeChange={state.setSelectedQuizType}
//           onOptionChange={state.handleOptionChange}
//           onAddOption={state.addOption}
//           onRemoveOption={state.removeOption}
//           onCorrectAnswersChange={state.setCorrectAnswers}
//           onAddQuestion={handleAddQuestion}
//         />
//       </AssignmentFormCard>
//     </div>
//   )
// }
