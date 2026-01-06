import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

import createAssignmentMutation from "@/app/(dashboard)/data/mutations/create-assignment.mutation"
import type { FormData, RubricItem } from "@/app/hooks/useCreateAssignmentForm"
import { formatDateToISOString } from "@/lib/helpers"

export function useCreateAssignmentMutation() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createAssignment] = useMutation(createAssignmentMutation)

  const submit = async (formData: FormData, rubricItems: RubricItem[]) => {
    if (formData.assignmentType === null) {
      console.error("Assignment type is required")
      return false
    }

    setIsSubmitting(true)
    try {
      await createAssignment({
        title: formData.title,
        courseId: formData.courseId,
        description: formData.description || "",
        deadline: formatDateToISOString(formData.deadline),
        maxScore: formData.maxScore,
        assignmentType: formData.assignmentType,
        rubric: rubricItems,
        canSubmitLate: formData.canSubmitLate,
        shouldRequireFileUpload: formData.shouldRequireFileUpload,
      })
      return true
    } catch (error) {
      console.error("Failed to create assignment:", error)
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    isSubmitting,
    submit,
  }
}
