"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import {
  useCreateAssignmentForm,
  useCreateAssignmentMutation,
  useTeacherCourses,
} from "@/app/hooks"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"

import { AttachmentsCard } from "@/app/(dashboard)/components/assignment/form-cards/AttachmentsCard"
import { BasicInfoCard } from "@/app/(dashboard)/components/assignment/form-cards/BasicInfoCard"
import { InstructionsCard } from "@/app/(dashboard)/components/assignment/form-cards/InstructionsCard"
import { RubricCard } from "@/app/(dashboard)/components/assignment/form-cards/RubricCard"
import { SubmissionSettingsCard } from "@/app/(dashboard)/components/assignment/form-cards/SubmissionSettingsCard"

export default function CreateAssignmentPage() {
  const { formData, rubricItems, setRubricItems, files, setFiles, handleFormChange } =
    useCreateAssignmentForm()
  const { courses, isLoading: isLoadingCourses } = useTeacherCourses()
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
    await handleSubmit(formData, rubricItems, files)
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
                courses={courses || []}
                isLoading={isLoadingCourses}
                formData={formData}
                onFormChange={handleFormChange}
              />
              <InstructionsCard
                instructions={formData.instructions}
                onInstructionsChange={(value) => handleFormChange("instructions", value)}
              />
              <RubricCard
                items={rubricItems}
                onAdd={(item) => setRubricItems([...rubricItems, item])}
                onRemove={(id) => setRubricItems(rubricItems.filter((item) => item.id !== id))}
              />
              <AttachmentsCard files={files} onFilesChange={setFiles} isLoading={isSubmitting} />
              <SubmissionSettingsCard
                canSubmitLate={formData.canSubmitLate}
                shouldRequireFileUpload={formData.shouldRequireFileUpload}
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
