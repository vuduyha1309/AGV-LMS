"use client"

import { AssignmentInfoCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentInfoCard"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import type { SubmissionStatus } from "@prisma/client"
import type { JsonValue } from "@prisma/client/runtime/library"

interface StudentAssignmentInfoCardProps {
  title: string | null
  description: string | null
  instructions: string | null
  duration: number | null
  maxScore: number | null
  courseName: string | null
  submissionStatus?: SubmissionStatus
  rubric?: string | null
  tags?: string[]
  attachments?: Array<{
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
    fileType: string | null
  }>
  canDoAssignment?: boolean
  questions?: Array<{
    id: string
    question: string | null
    content: JsonValue
    answer: JsonValue
    order: number | null
    shouldRequireFileUpload: boolean
  }>
  answers?: { questionId: string; answer: unknown }[]
  onAnswersChange?: (answers: { questionId: string; answer: unknown }[]) => void
  onFilesChange?: (files: { questionId: string; files: File[] }[]) => void
  submittedAnswers?: StudentSubmissionAnswer[]
  questionsCardRef?: React.Ref<HTMLDivElement>
  submissionId?: string
  assignmentId?: string
}

export function StudentAssignmentInfoCard({
  title,
  description,
  instructions,
  duration,
  maxScore,
  courseName,
  submissionStatus,
  rubric,
  tags,
  attachments,
  canDoAssignment,
  questions,
  answers,
  onAnswersChange,
  onFilesChange,
  submittedAnswers,
  questionsCardRef,
  submissionId,
  assignmentId,
}: StudentAssignmentInfoCardProps) {
  return (
    <AssignmentInfoCard
      assignmentName={title || "Không có tiêu đề"}
      description={description}
      instructions={instructions}
      duration={duration}
      maxScore={maxScore || 0}
      courseName={courseName}
      submissionStatus={submissionStatus}
      rubric={rubric}
      tags={tags}
      attachments={attachments}
      hideRubric={false}
      isStudent={true}
      canDoAssignment={canDoAssignment}
      questions={questions}
      answers={answers}
      onAnswersChange={onAnswersChange}
      onFilesChange={onFilesChange}
      submittedAnswers={submittedAnswers}
      questionsCardRef={questionsCardRef}
      submissionId={submissionId}
      assignmentId={assignmentId}
    />
  )
}
