"use client"

import publishAssignmentMutation from "@/app/(dashboard)/data/mutations/publish-assignment.mutation"
import { TEACHER_ROUTES } from "@/lib/constants"
import { validateAssignmentForPublish } from "@/lib/helpers/validate-assignment"
import type { FormData } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface UsePublishAssignmentProps {
  assignmentId: string | null
}

export function usePublishAssignment({ assignmentId }: UsePublishAssignmentProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)

  const [publishAssignment] = useMutation(publishAssignmentMutation)

  const handlePublish = async (formData: FormData) => {
    setIsSubmitting(true)
    try {
      if (!assignmentId) {
        throw new Error("Assignment ID không tồn tại")
      }

      const validation = validateAssignmentForPublish(formData)
      if (!validation.valid) {
        throw new Error(validation.message || "Validation failed")
      }

      await publishAssignment({
        id: assignmentId,
      })

      setShowSuccessDialog(true)
      setTimeout(() => {
        router.push(TEACHER_ROUTES.ASSIGNMENT.EDIT(assignmentId) as Route)
      }, 1500)
    } catch (error) {
      const message = error instanceof Error ? error.message : "Có lỗi xảy ra khi xuất bản bài tập"
      setErrorMessage(message)
      setShowErrorDialog(true)
      console.error("Publish error:", error)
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
  }
}
