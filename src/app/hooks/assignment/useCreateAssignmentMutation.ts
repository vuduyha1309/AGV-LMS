import deleteAssignmentMutation from "@/app/(dashboard)/data/mutations/delete-assignment.mutation"
import updateCompleteAssignmentMutation from "@/app/(dashboard)/data/mutations/update-complete-assignment.mutation"
import { useAssignmentBeforeUnload } from "@/app/hooks/assignment/useAssignmentBeforeUnload"
import { useAssignmentCleanup } from "@/app/hooks/assignment/useAssignmentCleanup"
import { useAssignmentInit } from "@/app/hooks/assignment/useAssignmentInit"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"

export function useCreateAssignmentMutation() {
  const router = useRouter()
  const [assignmentId, setAssignmentId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [isDirty, setIsDirty] = useState(false)

  const [updateCompleteAssignment] = useMutation(updateCompleteAssignmentMutation)

  const assignmentIdRef = useRef<string | null>(null)
  const [deleteAssignment] = useMutation(deleteAssignmentMutation)

  // Restore isDirty from sessionStorage on mount
  useEffect(() => {
    const hasChanges = sessionStorage.getItem("assignment_has_changes") === "true"
    if (hasChanges) {
      setIsDirty(true)
    }
  }, [])

  // Initialize assignment FIRST, before cleanup
  useAssignmentInit({ setAssignmentId, setErrorMessage, setShowErrorDialog, assignmentIdRef })

  // Track isDirty in sessionStorage for reload cleanup
  useEffect(() => {
    sessionStorage.setItem("assignment_has_changes", isDirty ? "true" : "false")
  }, [isDirty])

  // Cleanup pending assignment on reload if not edited
  useEffect(() => {
    const pendingId = localStorage.getItem("pending_assignment_id")
    const hasChanges = sessionStorage.getItem("assignment_has_changes") === "true"

    if (pendingId && !hasChanges) {
      deleteAssignment({ id: pendingId }).catch(() => {})
      localStorage.removeItem("pending_assignment_id")
      sessionStorage.removeItem("assignment_has_changes")
    }
  }, [deleteAssignment])

  useAssignmentBeforeUnload(isDirty)
  useAssignmentCleanup(assignmentId, isDirty, assignmentIdRef)

  const handleSubmit = async (
    formData: FormData,
    rubricItems: RubricItem[],
    files: AssignmentFileInput[],
    resetForm: () => void,
    currentAssignmentId: string | null
  ) => {
    setIsSubmitting(true)
    try {
      if (!currentAssignmentId) {
        throw new Error("Assignment ID không tồn tại")
      }

      await updateCompleteAssignment({
        id: currentAssignmentId,
        title: formData.title || "Bài tập không có tiêu đề",
        description: formData.description,
        instructions: formData.instructions,
        duration: formData.duration,
        maxScore: formData.maxScore,
        assignmentStatus: formData.assignmentStatus,
        tags: formData.tags,
        rubric: rubricItems,
        questions: formData.questions,
        files: files?.map((f) => ({
          fileName: f.fileName,
          objectKey: f.objectKey,
          fileSize: f.fileSize,
          fileType: f.fileType,
        })),
        canSubmitLate: formData.canSubmitLate,
        shouldRequireFileUpload: formData.shouldRequireFileUpload,
      })

      setShowSuccessDialog(true)
      resetForm()
      setIsDirty(false)
      // Clear so cleanup won't delete it
      assignmentIdRef.current = null
      localStorage.removeItem("pending_assignment_id")
      sessionStorage.removeItem("assignment_has_changes")
      router.push("/teacher/assignment")
    } catch (error) {
      const message = error instanceof Error ? error.message : "Có lỗi xảy ra khi tạo bài tập"
      setErrorMessage(message)
      setShowErrorDialog(true)
      console.error("Submit error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    assignmentId,
    isSubmitting,
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    isDirty,
    setIsDirty,
  }
}
