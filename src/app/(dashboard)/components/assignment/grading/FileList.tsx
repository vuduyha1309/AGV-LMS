import { useDownloadFile } from "@/app/(dashboard)/hooks/useDownloadFile"
import { formatFileSize } from "@/lib/helpers/upload-assignment-files"
import { Download } from "lucide-react"

interface FileListProps {
  files: {
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
  }[]
}

export function FileList({ files }: FileListProps) {
  const { downloadingFileId, handleDownloadFile } = useDownloadFile()

  if (!files || files.length === 0) {
    return null
  }

  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs font-medium text-gray-700">Các file đã tải lên:</p>
      <div className="space-y-1">
        {files.map((file) => (
          <div
            key={file.id}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-sm text-gray-900 truncate">{file.fileName}</span>
              <span className="text-xs text-gray-500 whitespace-nowrap">
                ({formatFileSize(file.fileSize || 0)})
              </span>
            </div>
            <button
              onClick={() => handleDownloadFile(file)}
              disabled={downloadingFileId === file.id}
              className="ml-2 flex-shrink-0 p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Tải xuống"
            >
              <Download size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
