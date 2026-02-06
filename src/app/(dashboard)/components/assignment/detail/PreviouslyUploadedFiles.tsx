"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatFileSize } from "@/lib/helpers/upload-assignment-files"
import { useDownloadFile } from "@/lib/hooks/common"
import { useDeleteSubmissionFile } from "@/lib/hooks/student/useDeleteSubmissionFile"
import { Download, Trash2 } from "lucide-react"

export interface SubmittedFileMetadata {
  id?: string
  fileName: string
  objectKey: string
  fileSize?: number | null
  fileType?: string | null
}

interface PreviouslyUploadedFilesProps {
  files: SubmittedFileMetadata[]
  submissionId?: string
  onDeleteSuccess?: (fileId: string) => void
}

export function PreviouslyUploadedFiles({
  files,
  submissionId,
  onDeleteSuccess,
}: PreviouslyUploadedFilesProps) {
  const { downloadingFileId, handleDownloadFile } = useDownloadFile()
  const { deletingFileId, handleDeleteFile } = useDeleteSubmissionFile({
    submissionId,
    onDeleteSuccess,
  })

  if (files.length === 0) {
    return null
  }

  return (
    <div className="mt-4 space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Các file đã tải lên ({files.length})</h3>
      <div className="space-y-2">
        {files.map((file) => (
          <div
            key={file.id || file.objectKey}
            className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <ASSIGNMENT_PAGE_ICONS.FILE_TEXT className="h-4 w-4 text-gray-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 truncate">{file.fileName}</p>
                {file.fileSize && (
                  <p className="text-xs text-gray-600">{formatFileSize(file.fileSize)}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1 ml-2">
              <button
                onClick={() =>
                  handleDownloadFile({
                    id: file.objectKey,
                    fileName: file.fileName,
                    objectKey: file.objectKey,
                  })
                }
                disabled={downloadingFileId === file.objectKey}
                className="p-1 text-gray-600 hover:text-primary disabled:opacity-50 transition-colors"
                title="Tải xuống"
              >
                <Download className="h-4 w-4" />
              </button>
              {file.id && (
                <button
                  onClick={() => handleDeleteFile(file.id)}
                  disabled={deletingFileId === file.id}
                  className="p-1 text-gray-600 hover:text-red-600 disabled:opacity-50 transition-colors"
                  title="Xóa"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
