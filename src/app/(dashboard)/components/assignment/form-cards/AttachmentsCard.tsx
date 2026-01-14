import {
  AssignmentFormCard,
  DocumentUpload,
} from "@/app/(dashboard)/components/assignment/form-input"
import uploadAssignmentFileMutation from "@/app/(dashboard)/data/mutations/upload-assignment-file.mutation"
import type { FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { uploadAssignmentFiles } from "@/lib/helpers/upload-assignment-files"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

interface AttachmentsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isLoading?: boolean
}

export function AttachmentsCard({ assignmentId, isLoading }: AttachmentsCardProps) {
  const [uploadLoading, setUploadLoading] = useState(false)
  const [uploadMutation] = useMutation(uploadAssignmentFileMutation)

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles || !assignmentId) return

    setUploadLoading(true)
    try {
      const filesArray = Array.from(selectedFiles)
      await uploadAssignmentFiles(filesArray, uploadMutation, assignmentId)
    } catch (error) {
      console.error("Failed to upload files:", error)
    } finally {
      setUploadLoading(false)
    }
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <DocumentUpload onFilesSelect={handleFileSelect} isLoading={isLoading || uploadLoading} />
    </AssignmentFormCard>
  )
}
