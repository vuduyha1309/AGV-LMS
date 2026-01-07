import {
  AssignmentFormCard,
  DocumentUpload,
} from "@/app/(dashboard)/components/assignment/form-input"
import type { AssignmentFileInput } from "@/app/hooks/useCreateAssignmentForm"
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

  const handleRemoveFile = (fileId: string) => {
    onFilesChange(files.filter((f) => f.id !== fileId))
  }

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <DocumentUpload onFilesSelect={handleFileSelect} isLoading={isLoading} />
      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file) => (
            <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">{file.fileName}</p>
                <p className="text-xs text-gray-500">
                  {file.fileSize ? (file.fileSize / 1024).toFixed(2) : "Unknown"} KB
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFile(file.id)}
                className="text-red-500 hover:text-red-700 text-sm"
              >
                Xóa
              </button>
            </div>
          ))}
        </div>
      )}
    </AssignmentFormCard>
  )
}
