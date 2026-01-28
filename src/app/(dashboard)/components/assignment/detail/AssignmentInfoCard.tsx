"use client"

import { AssignmentContent } from "@/app/(dashboard)/components/assignment/detail/AssignmentContent"
import { AssignmentHeader } from "@/app/(dashboard)/components/assignment/detail/AssignmentHeader"
import { AssignmentSettings } from "@/app/(dashboard)/components/assignment/detail/AssignmentSettings"
import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { SubmissionStatus } from "@prisma/client"

type AssignmentInfoCardProps = Partial<
  Pick<
    AssignmentDetail,
    | "assignmentName"
    | "instructions"
    | "duration"
    | "description"
    | "maxScore"
    | "assignmentStatus"
    | "canSubmitLate"
    | "shouldShuffleQuestions"
    | "rubric"
  >
> & {
  assignmentName: string
  onEdit?: () => void
  courseName?: string | null
  submissionStatus?: SubmissionStatus | null
  hideRubric?: boolean
}

export function AssignmentInfoCard({
  assignmentName,
  instructions,
  duration,
  onEdit,
  courseName,
  submissionStatus,
  description,
  maxScore,
  assignmentStatus,
  canSubmitLate,
  shouldShuffleQuestions,
  rubric,
  hideRubric,
}: AssignmentInfoCardProps) {
  return (
    <div className="space-y-4">
      <AssignmentHeader
        assignmentName={assignmentName || "Untitled Assignment"}
        duration={duration}
        maxScore={maxScore}
        assignmentStatus={assignmentStatus}
        submissionStatus={submissionStatus}
        courseName={courseName}
        onEdit={onEdit}
      />

      <AssignmentContent
        description={description}
        instructions={instructions}
        rubric={!hideRubric ? rubric : undefined}
      />

      <AssignmentSettings
        canSubmitLate={canSubmitLate}
        shouldShuffleQuestions={shouldShuffleQuestions}
      />
    </div>
  )
}
