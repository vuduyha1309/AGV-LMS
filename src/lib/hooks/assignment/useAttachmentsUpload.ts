import deleteAssignmentFileMutation from "@/app/(dashboard)/data/mutations/assignment/delete-assignment-file.mutation"
import uploadAssignmentFileMutation from "@/app/(dashboard)/data/mutations/assignment/upload-assignment-file.mutation"
import { uploadAssignmentFiles } from "@/lib/helpers/upload-assignment-files"
import type { AssignmentFileInput, FormData } from "@/lib/types/assignment.types"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

interface UseAttachmentsUploadProps {
  assignmentId: string | null
  attachments: AssignmentFileInput[]
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
}

export function useAttachmentsUpload({
  assignmentId,
  attachments,
  onFormChange,
}: UseAttachmentsUploadProps) {
  const [uploadLoading, setUploadLoading] = useState(false)
  const [deletingFileId, setDeletingFileId] = useState<string | null>(null)
  const [uploadError, setUploadError] = useState<string>("")
  const [showErrorDialog, setShowErrorDialog] = useState(false)

  const [uploadMutation] = useMutation(uploadAssignmentFileMutation)
  const [deleteMutation] = useMutation(deleteAssignmentFileMutation)

  const handleDeleteFile = async (file: AssignmentFileInput) => {
    if (!file.id || !assignmentId) return

    setDeletingFileId(file.id)
    try {
      await deleteMutation({ fileId: file.id, assignmentId })
      // Remove from formData
      const updatedAttachments = attachments.filter((f) => f.id !== file.id)
      onFormChange("attachments", updatedAttachments)
    } catch (error) {
      console.error("Failed to delete file:", error)
    } finally {
      setDeletingFileId(null)
    }
  }

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles || !assignmentId) {
      return
    }

    setUploadLoading(true)
    setUploadError("")
    try {
      const filesArray = Array.from(selectedFiles)
      await uploadAssignmentFiles(filesArray, uploadMutation, assignmentId)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error)
      setUploadError(errorMessage)
      setShowErrorDialog(true)
    } finally {
      setUploadLoading(false)
    }
  }

  return {
    uploadLoading,
    deletingFileId,
    uploadError,
    showErrorDialog,
    setShowErrorDialog,
    handleFileSelect,
    handleDeleteFile,
  }
}
