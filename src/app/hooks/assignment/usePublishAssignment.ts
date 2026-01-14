"use client"

import publishAssignmentMutation from "@/app/(dashboard)/data/mutations/publish-assignment.mutation"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useMutation } from "@blitzjs/rpc"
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

      const title = formData.title
      const duration = formData.duration

      if (!title || !title.trim()) {
        throw new Error("Tiêu đề bài tập không được để trống")
      }

      if (!duration || duration <= 0) {
        throw new Error("Thời gian làm bài phải lớn hơn 0")
      }

      await publishAssignment({
        id: assignmentId,
      })

      setShowSuccessDialog(true)
      setTimeout(() => {
        router.push("/teacher/assignment")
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
