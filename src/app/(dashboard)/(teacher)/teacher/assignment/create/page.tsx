"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useCreateAssignmentForm, useCreateAssignmentMutation } from "@/app/hooks/assignment"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { useTeacherCourses } from "@/app/hooks"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useRouter } from "next/navigation"

export default function CreateAssignmentPage() {
  const router = useRouter()
  const { formData, rubricItems, files, handleFormChange, resetForm } = useCreateAssignmentForm()
  const { isLoading } = useTeacherCourses()
  const {
    isSubmitting,
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    assignmentId,
    setIsDirty,
    isDirty,
  } = useCreateAssignmentMutation()

  const handleFormChangeWithDirty = (key: keyof FormData, value: FormData[keyof FormData]) => {
    handleFormChange(key, value)
    setIsDirty(true)
  }

  const handleBack = () => {
    if (isDirty) {
      const shouldProceed = window.confirm(
        "Nếu thoát bây giờ, bài tập sẽ không được lưu. Bạn có chắc chắn muốn thoát?"
      )
      if (!shouldProceed) return
    }
    router.back()
  }

  const onSubmit = async () => {
    await handleSubmit(formData, rubricItems, files, resetForm, assignmentId)
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Tạo bài tập mới"
        description="Tạo bài tập mới cho học sinh"
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        onBack={handleBack}
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.SAVE,
            label: "Tạo bài tập",
            onClick: onSubmit,
            isLoading: isSubmitting,
            loadingText: "Đang tạo...",
          },
        ]}
      />
      <div className="border-t px-4 lg:px-6 py-8">
        <div className="space-y-6">
          {assignmentId && (
            <>
              <BasicInfoCard
                isLoading={isLoading}
                formData={formData}
                onFormChange={handleFormChangeWithDirty}
              />
              <FormTabs formData={formData} onFormChange={handleFormChangeWithDirty} />
              <SubmissionSettingsCard
                canSubmitLate={formData.canSubmitLate ?? false}
                shouldRequireFileUpload={formData.shouldRequireFileUpload ?? false}
                onCanSubmitLateChange={(value) => {
                  handleFormChangeWithDirty("canSubmitLate", value)
                }}
                onShouldRequireFileUploadChange={(value) => {
                  handleFormChangeWithDirty("shouldRequireFileUpload", value)
                }}
              />
            </>
          )}
        </div>
      </div>

      <ErrorDialog
        open={showErrorDialog}
        onOpenChange={setShowErrorDialog}
        message={errorMessage}
      />

      <SuccessDialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog} />
    </div>
  )
}
