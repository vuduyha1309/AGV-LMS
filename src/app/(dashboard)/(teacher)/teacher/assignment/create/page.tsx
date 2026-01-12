"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import {
  useCreateAssignmentForm,
  useCreateAssignmentMutation,
  useTeacherCourses,
} from "@/app/hooks"
import { useQuestionsCache } from "@/app/hooks/assignment"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"

export default function CreateAssignmentPage() {
  const { clearCache } = useQuestionsCache()
  const { formData, rubricItems, files, handleFormChange, resetForm } = useCreateAssignmentForm(
    () => {
      clearCache()
    }
  )
  const { isLoading } = useTeacherCourses()
  const {
    isSubmitting,
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    mounted,
  } = useCreateAssignmentMutation()

  const onSubmit = async () => {
    await handleSubmit(formData, rubricItems, files, resetForm)
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Tạo bài tập mới"
        description="Tạo bài tập mới cho học sinh"
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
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
          {mounted && (
            <>
              <BasicInfoCard
                isLoading={isLoading}
                formData={formData}
                onFormChange={handleFormChange}
              />
              <FormTabs formData={formData} onFormChange={handleFormChange} />
              <SubmissionSettingsCard
                canSubmitLate={formData.canSubmitLate ?? false}
                shouldRequireFileUpload={formData.shouldRequireFileUpload ?? false}
                onCanSubmitLateChange={(value) => handleFormChange("canSubmitLate", value)}
                onShouldRequireFileUploadChange={(value) =>
                  handleFormChange("shouldRequireFileUpload", value)
                }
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
