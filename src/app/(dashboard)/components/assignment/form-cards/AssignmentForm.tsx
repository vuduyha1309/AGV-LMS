"use client"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useTeacherCourses } from "@/app/hooks"

interface AssignmentFormProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
}

export function AssignmentForm({ formData, onFormChange, assignmentId }: AssignmentFormProps) {
  const { isLoading } = useTeacherCourses()

  if (!assignmentId) return null

  return (
    <div className="space-y-6">
      <BasicInfoCard isLoading={isLoading} formData={formData} onFormChange={onFormChange} />
      <FormTabs formData={formData} onFormChange={onFormChange} assignmentId={assignmentId} />
      <SubmissionSettingsCard
        canSubmitLate={formData.canSubmitLate ?? false}
        shouldRequireFileUpload={formData.shouldRequireFileUpload ?? false}
        onCanSubmitLateChange={(value) => {
          onFormChange("canSubmitLate", value)
        }}
        onShouldRequireFileUploadChange={(value) => {
          onFormChange("shouldRequireFileUpload", value)
        }}
      />
    </div>
  )
}
