"use client"

import {
  BasicInfoCard,
  FormTabs,
  SubmissionSettingsCard,
} from "@/app/(dashboard)/components/assignment/form-cards"
import { useTeacherCourses } from "@/lib/hooks"
import type { FormData } from "@/lib/types/assignment.types"

interface AssignmentFormProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isEditing?: boolean
  isLoading?: boolean
}

export function AssignmentForm({
  formData,
  onFormChange,
  assignmentId,
  isEditing = false,
  isLoading = false,
}: AssignmentFormProps) {
  const { isLoading: courseLoading } = useTeacherCourses()

  if (!assignmentId) return null

  return (
    <div className="space-y-6">
      <BasicInfoCard isLoading={courseLoading} formData={formData} onFormChange={onFormChange} />
      <FormTabs
        formData={formData}
        onFormChange={onFormChange}
        assignmentId={assignmentId}
        isEditing={isEditing}
        isLoading={isLoading}
      />
      <SubmissionSettingsCard
        shouldShuffleQuestions={formData.shouldShuffleQuestions ?? false}
        onShouldShuffleQuestionsChange={(value) => {
          onFormChange("shouldShuffleQuestions", value)
        }}
      />
    </div>
  )
}
