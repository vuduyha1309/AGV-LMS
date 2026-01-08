import { AssignmentFormCard } from "@/app/(dashboard)/components/assignment/form-input/AssignmentFormCard"
import { DocumentUpload } from "@/app/(dashboard)/components/assignment/form-input/DocumentUpload"
import { AssignmentFileInput } from "@/app/hooks/assignment/useCreateAssignmentForm"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

interface AttachmentsCardProps {
  files: AssignmentFileInput[]
  onFilesChange: (files: AssignmentFileInput[]) => void
  isLoading?: boolean
}

export function AttachmentsCard({ files, onFilesChange, isLoading }: AttachmentsCardProps) {
  const handleFileSelect = async (selectedFiles: FileList | null) => {
    if (!selectedFiles) return

    const newFiles: AssignmentFileInput[] = Array.from(selectedFiles).map((file) => ({
      id: `${Date.now()}-${Math.random()}`,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      file,
    }))

    onFilesChange([...files, ...newFiles])
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <DocumentUpload onFilesSelect={handleFileSelect} isLoading={isLoading} />
    </AssignmentFormCard>
  )
}
