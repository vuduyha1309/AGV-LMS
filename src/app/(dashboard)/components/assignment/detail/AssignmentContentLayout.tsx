"use client"

import {
  StudentAssignmentInfoCard,
  StudentAssignmentStatusCard,
  StudentAssignmentSubmissionCard,
} from "@/app/(dashboard)/components/assignment/detail"
import { StudentSubmissionAnswer } from "@/app/(dashboard)/data/queries/assigment/get-student-assignment-detail.query"
import { ASSIGNMENT_DEFAULTS } from "@/lib/constants"
import type { AnswerType, AssignmentSubmissionData } from "@/lib/types/assignment-submission.types"
import type { Submission } from "@prisma/client"

interface AssignmentContentLayoutProps {
  canDoAssignment: boolean
  assignmentData: AssignmentSubmissionData
  answers: AnswerType[]
  onAnswersChange: (answers: AnswerType[]) => void
  onSubmit: (notes: string) => Promise<void>
  isLoading: boolean
  questionsCardRef: React.Ref<HTMLDivElement>
  submissionId?: string
}

function getAssignmentInfoCardProps(
  assignmentData: AssignmentSubmissionData,
  answers: AnswerType[],
  onAnswersChange: (answers: AnswerType[]) => void,
  canDoAssignment: boolean,
  questionsCardRef: React.Ref<HTMLDivElement>,
  submissionId?: string,
  onFilesChange?: (files: { questionId: string; files: File[] }[]) => void
) {
  return {
    title: assignmentData.title || ASSIGNMENT_DEFAULTS.TITLE,
    description: assignmentData.description || ASSIGNMENT_DEFAULTS.DESCRIPTION,
    instructions: assignmentData.instructions || ASSIGNMENT_DEFAULTS.INSTRUCTIONS,
    duration: assignmentData.duration ?? ASSIGNMENT_DEFAULTS.DURATION,
    maxScore: assignmentData.maxScore || ASSIGNMENT_DEFAULTS.MAX_SCORE,
    courseName: assignmentData.courseName || "",
    submissionStatus: assignmentData.submission?.status,
    rubric: assignmentData.rubric as string | null | undefined,
    tags: assignmentData.tags,
    attachments: assignmentData.attachments as
      | {
          id: string
          fileName: string
          objectKey: string
          fileSize: number | null
          fileType: string | null
        }[]
      | undefined,
    canDoAssignment,
    questions: assignmentData.questions,
    answers,
    onAnswersChange,
    onFilesChange,
    submittedAnswers: (assignmentData.submission?.answers || []) as StudentSubmissionAnswer[],
    questionsCardRef,
    submissionId: submissionId || assignmentData.submission?.id,
    assignmentId: assignmentData.id,
  }
}

export function AssignmentContentLayout({
  canDoAssignment,
  assignmentData,
  answers,
  onAnswersChange,
  onSubmit,
  isLoading,
  questionsCardRef,
  submissionId,
}: AssignmentContentLayoutProps) {
  if (canDoAssignment) {
    const infoCardProps = getAssignmentInfoCardProps(
      assignmentData,
      answers,
      onAnswersChange,
      canDoAssignment,
      questionsCardRef,
      submissionId
    )

    return (
      <>
        <div className="flex-1 overflow-auto">
          <div className="flex flex-col gap-6 p-6 mx-auto max-w-7xl pb-32">
            <StudentAssignmentInfoCard {...infoCardProps} />
          </div>
        </div>

        <div className="sticky bottom-0 bg-background border-t border-border p-6">
          <div className="mx-auto max-w-7xl">
            <StudentAssignmentSubmissionCard
              onSubmit={onSubmit}
              isLoading={isLoading}
              questions={assignmentData.questions}
              submittedAnswers={
                (assignmentData.submission?.answers || []) as StudentSubmissionAnswer[]
              }
              answers={answers}
            />
          </div>
        </div>
      </>
    )
  }

  const infoCardProps = getAssignmentInfoCardProps(
    assignmentData,
    answers,
    onAnswersChange,
    canDoAssignment,
    questionsCardRef,
    submissionId
  )

  return (
    <div className="space-y-6 mx-6">
      <StudentAssignmentStatusCard
        submission={(assignmentData.submission as Submission | null) ?? null}
        maxScore={assignmentData.maxScore || 0}
      />
      <StudentAssignmentInfoCard {...infoCardProps} />
    </div>
  )
}
