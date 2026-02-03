import publishAssignmentMutation from "@/app/(dashboard)/data/mutations/publish-assignment.mutation"
import { TEACHER_ROUTES } from "@/lib/constants"
import { ASSIGNMENT_MESSAGES } from "@/lib/constants/assignment.constants"
import { useMutation } from "@blitzjs/rpc"
import { AssignmentStatus } from "db"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface UsePublishAssignmentProps {
  assignmentId: string | null
  assignmentStatus?: string
}

export function usePublishAssignment({
  assignmentId,
  assignmentStatus,
}: UsePublishAssignmentProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const successMessage = ASSIGNMENT_MESSAGES.SUCCESS_PUBLISHED

  const [publishAssignment] = useMutation(publishAssignmentMutation, {
    onError: (error) => {
      const message = error instanceof Error ? error.message : ASSIGNMENT_MESSAGES.ERROR_PUBLISHED
      setErrorMessage(message)
      setShowErrorDialog(true)
    },
  })

  const handlePublish = async () => {
    setIsSubmitting(true)
    try {
      if (!assignmentId) {
        throw new Error(ASSIGNMENT_MESSAGES.ASSIGNMENT_ID_MISSING)
      }

      // Only validate if already PUBLISHED (re-publish case)
      const isPublishing = assignmentStatus !== AssignmentStatus.DRAFT

      const result = await publishAssignment({
        id: assignmentId,
        isPublishing,
      })

      if (!result.success) {
        setErrorMessage(result.error || ASSIGNMENT_MESSAGES.ERROR_GENERIC)
        setShowErrorDialog(true)
        return
      }

      setShowSuccessDialog(true)
      setTimeout(() => {
        router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
      }, 1500)
    } catch (error) {
      const message = error instanceof Error ? error.message : ASSIGNMENT_MESSAGES.ERROR_PUBLISHED
      setErrorMessage(message)
      setShowErrorDialog(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    isSubmitting,
    handlePublish,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  }
}
