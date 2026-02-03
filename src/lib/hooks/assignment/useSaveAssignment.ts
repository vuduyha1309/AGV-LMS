import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/assignment/update-assignment.mutation"
import { ASSIGNMENT_STATUS, TEACHER_ROUTES } from "@/lib/constants"
import { ASSIGNMENT_VALIDATION_ERRORS } from "@/lib/constants/assignment-validation"
import {
  ASSIGNMENT_ERROR_MESSAGES_SAVE,
  ASSIGNMENT_MESSAGES,
} from "@/lib/constants/assignment.constants"
import { validateAssignmentForPublish } from "@/lib/helpers/validate-assignment"
import type { FormData } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface UseSaveAssignmentProps {
  assignmentId: string
}

export function useSaveAssignment({ assignmentId }: UseSaveAssignmentProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [successMessage, setSuccessMessage] = useState(ASSIGNMENT_MESSAGES.SUCCESS_UPDATED_EDIT)

  const [updateAssignment] = useMutation(updateAssignmentMutation)

  const handleSave = async (formData: FormData | null) => {
    if (!formData) return

    if (!formData.title || !formData.title.trim()) {
      setErrorMessage(ASSIGNMENT_VALIDATION_ERRORS.titleRequired)
      setShowErrorDialog(true)
      return
    }

    if (!formData.duration || formData.duration <= 0) {
      setErrorMessage(ASSIGNMENT_VALIDATION_ERRORS.durationRequired)
      setShowErrorDialog(true)
      return
    }

    if (!formData.maxScore || formData.maxScore <= 0) {
      setErrorMessage(ASSIGNMENT_VALIDATION_ERRORS.maxScoreRequired)
      setShowErrorDialog(true)
      return
    }

    if (!formData.instructions || !formData.instructions.trim()) {
      setErrorMessage(ASSIGNMENT_VALIDATION_ERRORS.instructionsRequired)
      setShowErrorDialog(true)
      return
    }

    if (formData.assignmentStatus === ASSIGNMENT_STATUS.PUBLISHED) {
      const validation = validateAssignmentForPublish(formData)
      if (!validation.valid) {
        setErrorMessage(validation.message || ASSIGNMENT_MESSAGES.VALIDATION_ERROR)
        setShowErrorDialog(true)
        return
      }
    }

    setIsSubmitting(true)
    try {
      await updateAssignment({
        id: assignmentId,
        title: formData.title,
        description: formData.description,
        instructions: formData.instructions,
        duration: formData.duration,
        maxScore: formData.maxScore,
        tags: formData.tags,
        rubric: formData.rubric,
        shouldShuffleQuestions: formData.shouldShuffleQuestions,
        assignmentStatus: formData.assignmentStatus,
      })

      setShowSuccessDialog(true)
      setTimeout(() => {
        router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
      }, 1500)
    } catch (error) {
      const message =
        error instanceof Error ? error.message : ASSIGNMENT_ERROR_MESSAGES_SAVE.SAVE_FAILED
      setErrorMessage(message)
      setShowErrorDialog(true)
      console.error("Save error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    isSubmitting,
    handleSave,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
    setSuccessMessage,
  }
}
