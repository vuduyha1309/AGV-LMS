"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import {
  useTeacherCourses,
  useUpdateAssignmentForm,
  useUpdateAssignmentMutation,
} from "@/app/hooks"
import { useQuestionsCache } from "@/app/hooks/assignment"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"

import { use } from "react"

interface EditAssignmentPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditAssignmentPage({ params }: EditAssignmentPageProps) {
  const { id: assignmentId } = use(params)
  const { clearCache } = useQuestionsCache()
  const { formData, rubricItems, files, handleFormChange, isLoadingAssignment, mounted } =
    useUpdateAssignmentForm(assignmentId)

  const { isLoading: isLoadingCourses } = useTeacherCourses()

  const {
    isSubmitting,
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
  } = useUpdateAssignmentMutation(assignmentId)

  const onSubmit = async () => {
    await handleSubmit(formData, rubricItems, files, () => {
      clearCache()
    })
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Chỉnh sửa bài tập"
        description="Cập nhật thông tin bài tập cho học sinh"
        showBackButton={false}
        showBackButtonText={true}
        backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.SAVE,
            label: "Lưu bài tập",
            onClick: onSubmit,
            isLoading: isSubmitting,
            loadingText: "Đang lưu...",
          },
        ]}
      />
      <div className="border-t px-4 lg:px-6 py-8">
        <div className="space-y-6">
          {mounted && isLoadingAssignment ? (
            <div className="text-center py-8">Loading...</div>
          ) : !mounted ? null : (
            <>
              <BasicInfoCard
                isLoading={isLoadingCourses}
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
