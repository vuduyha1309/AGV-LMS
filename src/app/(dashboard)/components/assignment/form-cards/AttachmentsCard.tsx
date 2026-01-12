import {
  AssignmentFormCard,
  DocumentUpload,
} from "@/app/(dashboard)/components/assignment/form-input"
import type { AssignmentFileInput, FormData } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface AttachmentsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  isLoading?: boolean
}

export function AttachmentsCard({ formData, onFormChange, isLoading }: AttachmentsCardProps) {
  const files = formData.attachments || []

  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles) return

    const newFiles: AssignmentFileInput[] = Array.from(selectedFiles).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      file,
    }))

    const updated = [...files, ...newFiles]
    onFormChange("attachments", updated as FormData["attachments"])
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <DocumentUpload onFilesSelect={handleFileSelect} isLoading={isLoading} />
    </AssignmentFormCard>
  )
}
