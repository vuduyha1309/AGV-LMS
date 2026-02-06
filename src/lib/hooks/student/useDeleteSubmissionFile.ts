import deleteSubmissionFile from "@/app/(dashboard)/data/mutations/submission/delete-submission-file.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

interface UseDeleteSubmissionFileProps {
  submissionId?: string
  onDeleteSuccess?: (fileId: string) => void
}

export function useDeleteSubmissionFile({
  submissionId,
  onDeleteSuccess,
}: UseDeleteSubmissionFileProps) {
  const [deletingFileId, setDeletingFileId] = useState<string | null>(null)
  const [deleteError, setDeleteError] = useState<string>("")

  const [deleteMutation] = useMutation(deleteSubmissionFile)

  const handleDeleteFile = async (fileId: string | undefined) => {
    if (!submissionId || !fileId) return

    setDeletingFileId(fileId)
    setDeleteError("")

    try {
      await deleteMutation({ fileId, submissionId })
      onDeleteSuccess?.(fileId)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to delete file"
      setDeleteError(errorMessage)
      console.error("Failed to delete submission file:", error)
    } finally {
      setDeletingFileId(null)
    }
  }

  return {
    deletingFileId,
    deleteError,
    handleDeleteFile,
  }
}
