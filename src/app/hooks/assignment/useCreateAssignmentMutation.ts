import createEmptyAssignmentMutation from "@/app/(dashboard)/data/mutations/create-empty-assignment.mutation"
import updateCompleteAssignmentMutation from "@/app/(dashboard)/data/mutations/update-complete-assignment.mutation"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { useMutation } from "@blitzjs/rpc"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export function useCreateAssignmentMutation() {
  const router = useRouter()
  const [assignmentId, setAssignmentId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)

  const [createEmptyAssignment] = useMutation(createEmptyAssignmentMutation)
  const [updateCompleteAssignment] = useMutation(updateCompleteAssignmentMutation)

  useEffect(() => {
    const initializeAssignment = async () => {
      try {
        const storedId = sessionStorage.getItem("createAssignmentId")
        if (storedId) {
          setAssignmentId(storedId)
          return
        }

        const result = await createEmptyAssignment()
        setAssignmentId(result.id)
        sessionStorage.setItem("createAssignmentId", result.id)
      } catch (error) {
        console.error("Failed to create empty assignment:", error)
        setErrorMessage("Không thể tạo bài tập rỗng")
        setShowErrorDialog(true)
      }
    }

    initializeAssignment()
  }, [])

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
      sessionStorage.removeItem("createAssignmentId")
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
  }
}
