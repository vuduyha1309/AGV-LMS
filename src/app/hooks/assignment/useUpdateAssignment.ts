import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/update-assignment.mutation"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface SubmitResult {
  success: boolean
  error: string
}

interface UseUpdateAssignmentMutationReturn {
  assignmentId: string
  isSubmitting: boolean
  showErrorDialog: boolean
  setShowErrorDialog: (show: boolean) => void
  errorMessage: string
  showSuccessDialog: boolean
  setShowSuccessDialog: (show: boolean) => void
  handleSubmit: (
    formData: FormData,
    rubricItems: RubricItem[],
    files: AssignmentFileInput[],
    onSuccess?: () => void
  ) => Promise<void>
  mounted: boolean
}

export function useUpdateAssignmentMutation(
  assignmentId: string
): UseUpdateAssignmentMutationReturn {
  const router = useRouter()
  const [updateAssignment] = useMutation(updateAssignmentMutation)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const submit = async (
    formData: FormData,
    rubricItems: RubricItem[],
    files: AssignmentFileInput[] = []
  ): Promise<SubmitResult> => {
    setIsSubmitting(true)
    try {
      const result = await updateAssignment({
        id: assignmentId,
        ...(formData.title && { title: formData.title }),
        ...(formData.description !== undefined && { description: formData.description }),
        ...(formData.instructions !== undefined && { instructions: formData.instructions }),
        ...(formData.duration !== undefined && { duration: formData.duration }),
        ...(formData.maxScore !== undefined && { maxScore: formData.maxScore }),
        ...(formData.assignmentStatus && { assignmentStatus: formData.assignmentStatus }),
        ...(formData.tags && formData.tags.length > 0 && { tags: formData.tags }),
        ...(formData.rubric !== undefined && { rubric: formData.rubric }),
        ...(formData.canSubmitLate !== undefined && { canSubmitLate: formData.canSubmitLate }),
        ...(formData.shouldRequireFileUpload !== undefined && {
          shouldRequireFileUpload: formData.shouldRequireFileUpload,
        }),
        ...(formData.questions &&
          formData.questions.length > 0 && { questions: formData.questions }),
        ...(files &&
          files.length > 0 &&
          files.some((f) => (f as unknown as Record<string, unknown>).objectKey) && {
            files: files
              .filter((f) => (f as unknown as Record<string, unknown>).objectKey)
              .map((f) => {
                const fileData = f as unknown as Record<string, unknown>
                return {
                  id: f.id,
                  fileName: f.fileName,
                  objectKey: String(fileData.objectKey || ""),
                  fileSize: f.fileSize,
                  fileType: f.fileType || undefined,
                }
              }),
          }),
      })

      if (result) {
        return { success: true, error: "" }
      }
      return { success: false, error: "Cập nhật bài tập thất bại" }
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Không thể cập nhật bài tập. Vui lòng thử lại."
      return { success: false, error: msg }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSubmit = async (
    formData: FormData,
    rubricItems: RubricItem[],
    files: AssignmentFileInput[] = [],
    onSuccess?: () => void
  ) => {
    const result = await submit(formData, rubricItems, files)
    if (result.success) {
      setShowSuccessDialog(true)
      setTimeout(() => {
        router.push(`/teacher/assignment`)
      }, 1500)
      onSuccess?.()
    } else {
      setErrorMessage(result.error)
      setShowErrorDialog(true)
    }
  }

  return {
    assignmentId,
    isSubmitting,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    handleSubmit,
    mounted,
  }
}
