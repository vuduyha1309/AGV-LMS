"use client"

import { CreateAssignmentPageContent } from "@/app/(dashboard)/components/assignment/form-cards/CreateAssignmentPageContent"
import { AuthErrorBoundary } from "@/components/shared/error/AuthErrorBoundary"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import {
  useAssignmentAutoSave,
  useCreateAssignmentForm,
  useCreateAssignmentMutation,
  useLoadAssignment,
  usePublishAssignment,
} from "@/lib/hooks/assignment"

import getCurrentUserQuery from "@/app/(dashboard)/data/queries/users/queries/getCurrentUser"
import { CLIENT_AUTH } from "@/lib/constants/authorization.constants"
import { useQuery } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"

export default function CreateAssignmentPage() {
  const [currentUser] = useQuery(getCurrentUserQuery, null)

  const { formData, handleFormChange, setFormData } = useCreateAssignmentForm()
  const {
    assignmentId,
    autosaveAssignment,
    showErrorDialog: showCreateErrorDialog,
    setShowErrorDialog: setShowCreateErrorDialog,
    errorMessage: createErrorMessage,
  } = useCreateAssignmentMutation()

  const {
    isSubmitting,
    handlePublish,
    showErrorDialog: showPublishErrorDialog,
    setShowErrorDialog: setShowPublishErrorDialog,
    errorMessage: publishErrorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  } = usePublishAssignment({ assignmentId, assignmentStatus: formData.assignmentStatus, formData })

  useLoadAssignment({
    assignmentId,
    setFormData,
  })

  const { saveStatus, lastSavedAt } = useAssignmentAutoSave({
    formData,
    assignmentId,
    autosaveAssignment,
  })

  if (currentUser && currentUser.role !== UserRole.TEACHER) {
    return (
      <AuthErrorBoundary
        error={new Error(CLIENT_AUTH.MESSAGES.WRONG_ROLE)}
        message={CLIENT_AUTH.MESSAGES.NOT_OWNER}
        redirectPath={CLIENT_AUTH.REDIRECT.TEACHER_DASHBOARD}
      />
    )
  }

  if (!assignmentId) {
    return <DashboardLoading fullScreen={false} message="Đang tạo bài tập..." />
  }

  return (
    <CreateAssignmentPageContent
      formData={formData}
      handleFormChange={handleFormChange}
      assignmentId={assignmentId}
      isSubmitting={isSubmitting}
      handlePublish={handlePublish}
      showCreateErrorDialog={showCreateErrorDialog}
      setShowCreateErrorDialog={setShowCreateErrorDialog}
      showPublishErrorDialog={showPublishErrorDialog}
      setShowPublishErrorDialog={setShowPublishErrorDialog}
      createErrorMessage={createErrorMessage}
      publishErrorMessage={publishErrorMessage}
      showSuccessDialog={showSuccessDialog}
      setShowSuccessDialog={setShowSuccessDialog}
      successMessage={successMessage}
      saveStatus={saveStatus}
      lastSavedAt={lastSavedAt}
    />
  )
}
