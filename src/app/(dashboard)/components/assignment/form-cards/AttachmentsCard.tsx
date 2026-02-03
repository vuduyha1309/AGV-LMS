import { ErrorDialog } from "@/app/(dashboard)/components/assignment/dialogs"
import {
  AssignmentFormCard,
  DocumentUpload,
} from "@/app/(dashboard)/components/assignment/form-input"
import { useDownloadFile } from "@/app/(dashboard)/hooks/useDownloadFile"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { useAttachmentsUpload } from "@/lib/hooks/assignment/useAttachmentsUpload"
import type { AssignmentFileInput, FormData } from "@/lib/types/assignment.types"
import { Download, FileText, Trash2 } from "lucide-react"

interface AttachmentsCardProps {
  formData: FormData
  onFormChange: (key: keyof FormData, value: FormData[keyof FormData]) => void
  assignmentId: string | null
  isLoading?: boolean
}

export function AttachmentsCard({
  formData,
  assignmentId,
  isLoading,
  onFormChange,
}: AttachmentsCardProps) {
  const attachments = formData.attachments || []
  const {
    uploadLoading,
    deletingFileId,
    uploadError,
    showErrorDialog,
    setShowErrorDialog,
    handleFileSelect,
    handleDeleteFile,
  } = useAttachmentsUpload({
    assignmentId,
    attachments,
    onFormChange,
  })

  const { downloadingFileId, handleDownloadFile } = useDownloadFile()

  return (
    <AssignmentFormCard icon={ASSIGNMENT_PAGE_ICONS.UPLOAD} title="Tài liệu đính kèm">
      <div className="space-y-4">
        <DocumentUpload
          onFilesSelect={handleFileSelect}
          isLoading={isLoading || uploadLoading}
          existingFilesCount={attachments.length}
          existingFileNames={attachments.map((f) => f.fileName)}
        />

        {attachments.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Tệp đã upload</h3>
            <ul className="space-y-2">
              {attachments.map((file: AssignmentFileInput) => (
                <li
                  key={file.objectKey}
                  className="flex items-center justify-between p-2 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <FileText className="h-4 w-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700 truncate">{file.fileName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        handleDownloadFile({
                          id: file.objectKey,
                          fileName: file.fileName,
                          objectKey: file.objectKey,
                        })
                      }
                      disabled={downloadingFileId === file.objectKey}
                      className="p-1 text-gray-600 hover:text-blue-600 disabled:opacity-50 transition-colors"
                      title="Tải xuống"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    {file.id && (
                      <button
                        onClick={() => handleDeleteFile(file)}
                        disabled={deletingFileId === file.id}
                        className="p-1 text-gray-600 hover:text-red-600 disabled:opacity-50 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <ErrorDialog open={showErrorDialog} onOpenChange={setShowErrorDialog} message={uploadError} />
    </AssignmentFormCard>
  )
}
