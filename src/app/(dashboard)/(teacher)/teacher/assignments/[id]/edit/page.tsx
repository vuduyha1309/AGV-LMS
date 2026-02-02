"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { AssignmentForm } from "@/app/(dashboard)/components/assignment/form-cards/AssignmentForm"
import { AutoSaveIndicator } from "@/app/(dashboard)/components/course-form/AutoSaveIndicator"
import { AuthErrorBoundary } from "@/components/shared/error/AuthErrorBoundary"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"
import { TEACHER_ROUTES } from "@/lib/constants/routes.constants"
import { useEditAssignmentAutosave, useEditAssignmentForm } from "@/lib/hooks/assignment"
import { useSaveAssignment } from "@/lib/hooks/assignment/useSaveAssignment"
import type { FormData } from "@/lib/types/assignment.types"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { use, useCallback } from "react"

interface EditAssignmentPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditAssignmentPage({ params }: EditAssignmentPageProps) {
  const { id: assignmentId } = use(params)
  const router = useRouter()

  const { formData, handleFormChange, isLoading, error } = useEditAssignmentForm({ assignmentId })

  const {
    isSubmitting,
    handleSave,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  } = useSaveAssignment({ assignmentId })

  const { saveStatus, lastSavedAt } = useEditAssignmentAutosave({
    formData,
    assignmentId,
  })

  const handleFormChangeWithDebounce = useCallback(
    (key: keyof FormData, value: FormData[keyof FormData]) => {
      handleFormChange(key, value)
    },
    [handleFormChange]
  )

  const handleBack = () => {
    router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
  }

  if (isLoading) {
    return <DashboardLoading />
  }

  if (error) {
    return <AuthErrorBoundary error={error} />
  }

  if (!formData) {
    return <div className="flex items-center justify-center h-screen">Không tìm thấy bài tập</div>
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Chỉnh sửa bài tập"
        description="Chỉnh sửa thông tin bài tập"
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        onBack={handleBack}
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.SAVE,
            label: "Lưu bài tập",
            onClick: () => {
              handleSave(formData)
            },
            isLoading: isSubmitting,
            loadingText: "Đang lưu...",
          },
        ]}
      />
      <div className="border-t px-4 lg:px-6 py-4 flex justify-end">
        <AutoSaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />
      </div>
      <div className="border-t px-4 lg:px-6 py-8">
        <div className="space-y-6">
          <AssignmentForm
            formData={formData}
            onFormChange={handleFormChangeWithDebounce}
            assignmentId={assignmentId}
            isEditing={true}
            isLoading={isLoading}
          />
        </div>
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
