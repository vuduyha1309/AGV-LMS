"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { AssignmentForm } from "@/app/(dashboard)/components/assignment/form-cards/AssignmentForm"
import { AuthErrorBoundary } from "@/components/shared/error/AuthErrorBoundary"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import {
  useAssignmentAutoSave,
  useCreateAssignmentForm,
  useCreateAssignmentMutation,
  useLoadAssignment,
  usePublishAssignment,
} from "@/lib/hooks/assignment"

import getCurrentUserQuery from "@/app/users/queries/getCurrentUser"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"
import { CLIENT_AUTH } from "@/lib/constants/authorization.constants"
import type { FormData } from "@/lib/types/assignment.types"
import { useQuery } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useCallback } from "react"

export default function CreateAssignmentPage() {
  const router = useRouter()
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
  } = usePublishAssignment({ assignmentId, assignmentStatus: formData.assignmentStatus })

  useLoadAssignment({
    assignmentId,
    setFormData,
  })

  useAssignmentAutoSave({
    formData,
    assignmentId,
    autosaveAssignment,
  })

  const handleFormChangeWithDebounce = useCallback(
    (key: keyof FormData, value: FormData[keyof FormData]) => {
      handleFormChange(key, value)
    },
    [handleFormChange]
  )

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
    <div className="space-y-6">
      <FormHeaderBase
        title="Tạo bài tập mới"
        description="Tạo bài tập mới cho học sinh"
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        onBack={() => router.back()}
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.SAVE,
            label: "Tạo bài tập",
            onClick: async () => {
              try {
                await handlePublish()
              } catch (e) {
                console.error("Publish error:", e)
              }
            },
            isLoading: isSubmitting,
            loadingText: "Đang lưu...",
          },
        ]}
      />
      <div className="border-t px-4 lg:px-6 py-8">
        <div className="space-y-6">
          <AssignmentForm
            formData={formData}
            onFormChange={handleFormChangeWithDebounce}
            assignmentId={assignmentId}
          />
        </div>
      </div>

      <ErrorDialog
        open={showCreateErrorDialog || showPublishErrorDialog}
        onOpenChange={(open) => {
          setShowCreateErrorDialog(open)
          setShowPublishErrorDialog(open)
        }}
        message={createErrorMessage || publishErrorMessage}
      />

      <SuccessDialog
        open={showSuccessDialog}
        onOpenChange={setShowSuccessDialog}
        message={successMessage}
      />
    </div>
  )
}
