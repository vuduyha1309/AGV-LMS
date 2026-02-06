"use client"

import { AssignmentContentLayout } from "@/app/(dashboard)/components/assignment/detail/AssignmentContentLayout"
import { AssignmentDetailHeader } from "@/app/(dashboard)/components/assignment/detail/AssignmentDetailHeader"
import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs/SuccessDialog"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useBackgroundSubmitTimer } from "@/lib/hooks/assignment/useBackgroundSubmitTimer"
import { useBreadcrumbLabel } from "@/lib/hooks/common"
import { useStudentAssignment } from "@/lib/hooks/student/useStudentAssignment"
import { SubmissionStatus } from "@prisma/client"
import { use, useState } from "react"

interface StudentAssignmentDetailPageProps {
  params: Promise<{
    id: string
  }>
  searchParams?: Promise<{
    lessonId?: string
  }>
}

export default function StudentAssignmentDetailPage({
  params,
  searchParams,
}: StudentAssignmentDetailPageProps) {
  const { id: assignmentId } = use(params)
  const { lessonId } = use(searchParams || Promise.resolve({ lessonId: undefined }))

  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    assignmentData,
    isLoading,
    questionsCardRef,
    answers,
    setAnswers,
    canDoAssignment,
    onSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
    submissionId,
  } = useStudentAssignment(assignmentId, lessonId)

  useBreadcrumbLabel(assignmentId, assignmentData?.title)

  useBackgroundSubmitTimer({
    submissionId: submissionId || assignmentData?.submission?.id || "",
    duration: assignmentData?.duration || 0,
    startTime: assignmentData?.submission?.submittedAt,
    onTimeUp:
      assignmentData?.submission?.status === SubmissionStatus.NOT_SUBMITTED
        ? async () => {
            await onSubmit("", true)
          }
        : undefined,
  })

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await onSubmit("", false)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading || !assignmentData) {
    return <DashboardLoading />
  }

  return (
    <div
      className={
        canDoAssignment
          ? "fixed inset-0 overflow-auto bg-background z-50 flex flex-col"
          : "space-y-6"
      }
    >
      <AssignmentDetailHeader
        canDoAssignment={canDoAssignment}
        title={assignmentData.title || "Chi tiết bài tập"}
        courseName={assignmentData.courseName}
        duration={assignmentData.duration || 0}
        submissionStartTime={assignmentData.submission?.submittedAt}
        onTimeUp={() => onSubmit("", true)}
        onSubmit={canDoAssignment ? handleSubmit : undefined}
        isSubmitting={isSubmitting}
      />

      <AssignmentContentLayout
        canDoAssignment={canDoAssignment}
        assignmentData={assignmentData}
        answers={answers}
        onAnswersChange={setAnswers}
        isLoading={isLoading}
        questionsCardRef={questionsCardRef}
        submissionId={submissionId}
      />

      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage}
      />
      <SuccessDialog
        open={showSuccessDialog}
        onOpenChange={setShowSuccessDialog}
        message={successMessage}
      />
    </div>
  )
}
