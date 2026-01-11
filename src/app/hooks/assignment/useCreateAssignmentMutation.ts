import { useMutation } from "@blitzjs/rpc"
import { useEffect, useState } from "react"

import createAssignmentMutation from "@/app/(dashboard)/data/mutations/create-assignment.mutation"
import uploadAssignmentFileMutation from "@/app/(dashboard)/data/mutations/upload-assignment-file.mutation"
import type {
  AssignmentFileInput,
  FormData,
  RubricItem,
} from "@/app/hooks/assignment/useCreateAssignmentForm"
import { validateAssignment } from "@/app/hooks/useAssignmentValidation"
import { QUESTION_TYPE } from "@/lib/constants"
import { uploadAssignmentFiles } from "@/lib/helpers/upload-assignment-files"
import { AssignmentType } from "@prisma/client"

interface SubmitResult {
  success: boolean
  error: string
}

const filterQuestionsByType = (
  questions: FormData["questions"],
  assignmentType: AssignmentType
) => {
  if (!questions?.length) return []

  return questions.filter((q) => {
    if (assignmentType === AssignmentType.FILL_IN_BLANK) {
      return q.type === QUESTION_TYPE.FILL_BLANK
    }
    if (assignmentType === AssignmentType.QUIZ) {
      return q.type === QUESTION_TYPE.SINGLE_CHOICE
    }
    return false
  })
}

export function useCreateAssignmentMutation() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [createAssignment] = useMutation(createAssignmentMutation)
  const [uploadFile] = useMutation(uploadAssignmentFileMutation)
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
    const validationError = validateAssignment(formData, rubricItems)
    if (validationError) {
      return { success: false, error: validationError }
    }

    setIsSubmitting(true)
    try {
      const uploadedFiles = files.length > 0 ? await uploadAssignmentFiles(files, uploadFile) : []
      const validatedFiles = uploadedFiles.filter(
        (
          file
        ): file is { fileName: string; fileSize: number; fileType: string; objectKey: string } =>
          file.fileSize !== null && file.fileType !== null
      )

      await createAssignment({
        title: formData.title,
        description: formData.description,
        instructions: formData.instructions,
        duration: formData.duration,
        maxScore: formData.maxScore,
        assignmentType: formData.assignmentType,
        assignmentStatus: formData.assignmentStatus,
        tags: formData.tags || [],
        rubric: rubricItems,
        questions: filterQuestionsByType(formData.questions, formData.assignmentType),
        canSubmitLate: formData.canSubmitLate,
        shouldRequireFileUpload: formData.shouldRequireFileUpload,
        files: validatedFiles,
      })
      return { success: true, error: "" }
    } catch (error) {
      const msg =
        error instanceof Error ? error.message : "Không thể tạo bài tập. Vui lòng thử lại."
      console.error("Failed to create assignment:", error)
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
      // Call the callback after success (e.g., to reset form)
      onSuccess?.()
    } else {
      setErrorMessage(result.error)
      setShowErrorDialog(true)
    }
  }

  return {
    isSubmitting,
    submit,
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    mounted,
  }
}
