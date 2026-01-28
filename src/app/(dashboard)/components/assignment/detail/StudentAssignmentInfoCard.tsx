"use client"

import { AssignmentInfoCard } from "@/app/(dashboard)/components/assignment/detail/AssignmentInfoCard"
import { SubmissionStatus } from "@prisma/client"

interface StudentAssignmentInfoCardProps {
  title: string | null
  description: string | null
  instructions: string | null
  duration: number | null
  maxScore: number | null
  courseName: string | null
  submissionStatus?: SubmissionStatus
}

export function StudentAssignmentInfoCard({
  title,
  description,
  instructions,
  duration,
  maxScore,
  courseName,
  submissionStatus,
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
      hideRubric={true}
    />
  )
}
