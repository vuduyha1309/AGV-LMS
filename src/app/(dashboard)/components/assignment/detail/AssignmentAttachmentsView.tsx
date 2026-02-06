"use client"

import { EmptyState } from "@/components/shared/empty-state"
import { useDownloadFile } from "@/lib/hooks/common"
import { Download, FileText } from "lucide-react"

interface AssignmentFile {
  id: string
  fileName: string
  objectKey: string
  fileSize?: number | null
  fileType?: string | null
}

interface AssignmentAttachmentsViewProps {
  attachments?: AssignmentFile[] | null
}

export function AssignmentAttachmentsView({ attachments }: AssignmentAttachmentsViewProps) {
  const { downloadingFileId, handleDownloadFile } = useDownloadFile()

  if (!attachments || attachments.length === 0) {
    return <EmptyState variant="assignment" title="Chưa có tệp đính kèm" size="sm" />
  }

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-900 mb-3">Tệp đã upload</h3>
      <ul className="space-y-2">
        {attachments.map((file: AssignmentFile) => (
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
                className={`p-1 text-gray-600 hover:text-primary disabled:opacity-50 transition-colors`}
                title="Tải xuống"
              >
                <Download className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
