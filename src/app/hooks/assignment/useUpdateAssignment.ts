import updateAssignmentMutation from "@/app/(dashboard)/data/mutations/update-assignment.mutation"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import type { AssignmentQuestion } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { AssignmentStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface SubmitResult {
  success: boolean
  error: string
}

interface UpdateAssignmentData {
  id: string
  title: string
  description?: string
  instructions?: string
  duration?: number
  maxScore?: number
  assignmentStatus?: AssignmentStatus
  tags?: string[]
  rubric?: RubricItem[]
  canSubmitLate?: boolean
  shouldRequireFileUpload?: boolean
  questions?: AssignmentQuestion[]
  files?: Array<{
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
    fileType?: string
  }>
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
      const updateData: UpdateAssignmentData = {
        id: assignmentId,
        title: formData.title,
      }

      if (formData.description != null) updateData.description = formData.description
      if (formData.instructions != null) updateData.instructions = formData.instructions
      if (formData.duration != null) updateData.duration = formData.duration
      if (formData.maxScore != null) updateData.maxScore = formData.maxScore
      if (formData.assignmentStatus) updateData.assignmentStatus = formData.assignmentStatus
      if (formData.tags?.length) updateData.tags = formData.tags
      if (formData.rubric != null) updateData.rubric = formData.rubric
      if (formData.canSubmitLate != null) updateData.canSubmitLate = formData.canSubmitLate
      if (formData.shouldRequireFileUpload != null)
        updateData.shouldRequireFileUpload = formData.shouldRequireFileUpload
      if (formData.questions?.length) updateData.questions = formData.questions

      if (files?.length > 0) {
        const validFiles = files.filter((f) => (f as unknown as Record<string, unknown>).objectKey)
        if (validFiles.length > 0) {
          updateData.files = validFiles.map((f) => {
            const fileData = f as unknown as Record<string, unknown>
            return {
              id: f.id,
              fileName: f.fileName,
              objectKey: String(fileData.objectKey || ""),
              fileSize: f.fileSize,
              fileType: f.fileType || undefined,
            }
          })
        }
      }

      const result = await updateAssignment(updateData)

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
