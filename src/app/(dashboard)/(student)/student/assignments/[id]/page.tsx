"use client"

import {
  StudentAssignmentInfoCard,
  StudentAssignmentStatusCard,
  StudentAssignmentSubmissionCard,
} from "@/app/(dashboard)/components/assignment/detail"
import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs/SuccessDialog"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useBreadcrumbLabel } from "@/lib/hooks/common"
import { useStudentAssignment } from "@/lib/hooks/student/useStudentAssignment"
import { use } from "react"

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
  } = useStudentAssignment(assignmentId, lessonId)

  useBreadcrumbLabel(assignmentId, assignmentData?.title)

  if (isLoading || !assignmentData) {
    return <DashboardLoading />
  }

  return (
    <div
      className={canDoAssignment ? "fixed inset-0 overflow-auto bg-background z-50" : "space-y-6"}
    >
      <FormHeaderBase
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Quay lại danh sách"
      />

      <div className={`flex flex-col gap-6 ${canDoAssignment ? "p-6 mx-auto max-w-7xl" : "mx-6"}`}>
        {!canDoAssignment && (
          <StudentAssignmentStatusCard
            submission={assignmentData.submission}
            maxScore={assignmentData.maxScore}
          />
        )}

        <StudentAssignmentInfoCard
          title={assignmentData.title}
          description={assignmentData.description}
          instructions={assignmentData.instructions}
          duration={assignmentData.duration}
          maxScore={assignmentData.maxScore}
          courseName={assignmentData.courseName}
          submissionStatus={assignmentData.submission?.status}
          rubric={assignmentData.rubric as string | null | undefined}
          tags={assignmentData.tags}
          attachments={assignmentData.attachments}
          canDoAssignment={canDoAssignment}
          questions={assignmentData.questions}
          answers={answers}
          onAnswersChange={(newAnswers) => setAnswers(newAnswers)}
          onFilesChange={undefined}
          submittedAnswers={assignmentData.submission?.answers}
          questionsCardRef={questionsCardRef}
        />
      </div>

      <div className={`${canDoAssignment ? "p-6 mx-auto max-w-7xl" : "mx-6"} space-y-6`}>
        {canDoAssignment && (
          <StudentAssignmentSubmissionCard
            onSubmit={onSubmit}
            isLoading={isLoading}
            questions={assignmentData.questions}
            submittedAnswers={assignmentData.submission?.answers}
            answers={answers}
          />
        )}
      </div>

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
