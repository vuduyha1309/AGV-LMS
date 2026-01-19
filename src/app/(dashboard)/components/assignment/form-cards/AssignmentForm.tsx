"use client"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { useTeacherCourses } from "@/app/hooks"
import type { FormData } from "@/lib/types/assignment.types"

interface AssignmentFormProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isEditing?: boolean
}

export function AssignmentForm({
  formData,
  onFormChange,
  assignmentId,
  isEditing = false,
}: AssignmentFormProps) {
  const { isLoading } = useTeacherCourses()

  if (!assignmentId) return null

  return (
    <div className="space-y-6">
      <BasicInfoCard isLoading={isLoading} formData={formData} onFormChange={onFormChange} />
      <FormTabs
        formData={formData}
        onFormChange={onFormChange}
        assignmentId={assignmentId}
        isEditing={isEditing}
      />
      <SubmissionSettingsCard
        canSubmitLate={formData.canSubmitLate ?? false}
        shouldRequireFileUpload={formData.shouldRequireFileUpload ?? false}
        shouldShuffleQuestions={formData.shouldShuffleQuestions ?? false}
        onCanSubmitLateChange={(value) => {
          onFormChange("canSubmitLate", value)
        }}
        onShouldRequireFileUploadChange={(value) => {
          onFormChange("shouldRequireFileUpload", value)
        }}
        onShouldShuffleQuestionsChange={(value) => {
          onFormChange("shouldShuffleQuestions", value)
        }}
      />
    </div>
  )
}
