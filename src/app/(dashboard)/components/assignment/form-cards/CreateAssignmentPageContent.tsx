"use client"

import { ErrorDialog, SuccessDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import { AssignmentForm } from "@/app/(dashboard)/components/assignment/form-cards/AssignmentForm"
import { AutoSaveIndicator } from "@/app/(dashboard)/components/course-form/AutoSaveIndicator"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { ASSIGNMENT_PAGE_ICONS, FORM_HEADER_ICONS } from "@/lib/constants"
import type { FormData } from "@/lib/types/assignment.types"
import type { SaveStatus } from "@/lib/types/autosave.types"
import { useRouter } from "next/navigation"
import { useCallback } from "react"

interface CreateAssignmentPageContentProps {
  formData: FormData
  handleFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string
  isSubmitting: boolean
  handlePublish: () => Promise<void>
  showCreateErrorDialog: boolean
  setShowCreateErrorDialog: (open: boolean) => void
  showPublishErrorDialog: boolean
  setShowPublishErrorDialog: (open: boolean) => void
  createErrorMessage: string | null
  publishErrorMessage: string | null
  showSuccessDialog: boolean
  setShowSuccessDialog: (open: boolean) => void
  successMessage: string
  saveStatus: SaveStatus
  lastSavedAt: Date | null
}

export function CreateAssignmentPageContent({
  formData,
  handleFormChange,
  assignmentId,
  isSubmitting,
  handlePublish,
  showCreateErrorDialog,
  setShowCreateErrorDialog,
  showPublishErrorDialog,
  setShowPublishErrorDialog,
  createErrorMessage,
  publishErrorMessage,
  showSuccessDialog,
  setShowSuccessDialog,
  successMessage,
  saveStatus,
  lastSavedAt,
}: CreateAssignmentPageContentProps) {
  const router = useRouter()

  const handleFormChangeWithDebounce = useCallback(
    (key: keyof FormData, value: FormData[keyof FormData]) => {
      handleFormChange(key, value)
    },
    [handleFormChange]
  )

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
      <div className="border-t px-4 lg:px-6 py-4 flex justify-end">
        <AutoSaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />
      </div>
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
        message={createErrorMessage || publishErrorMessage || ""}
      />

      <SuccessDialog
        open={showSuccessDialog}
        onOpenChange={setShowSuccessDialog}
        message={successMessage}
      />
    </div>
  )
}
