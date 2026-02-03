"use client"

import { ANSWER_DISPLAY_COLORS } from "@/lib/constants"
import { FILE_UPLOAD_ICONS } from "@/lib/constants/icons.constants"
import { formatFileSize } from "@/lib/helpers/upload-assignment-files"

interface FileListDisplayProps {
  files: File[]
  isTeacherView?: boolean
  shouldRequireFileUpload?: boolean
  onRemoveFile: (index: number) => void
}

export function FileListDisplay({
  files,
  isTeacherView,
  shouldRequireFileUpload,
  onRemoveFile,
}: FileListDisplayProps) {
  if (isTeacherView || !shouldRequireFileUpload || files.length === 0) {
    return null
  }

  const TrashIcon = FILE_UPLOAD_ICONS.TRASH

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-gray-700">Các file đã chọn:</p>
      <div className="space-y-1">
        {files.map((file, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-200"
          >
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className="text-sm text-gray-900 truncate">{file.name}</span>
              <span className="text-xs text-gray-500 whitespace-nowrap">
                ({formatFileSize(file.size)})
              </span>
            </div>
            <button
              onClick={() => onRemoveFile(index)}
              className={`ml-2 flex items-center gap-1 text-xs ${ANSWER_DISPLAY_COLORS.WRONG_ANSWER.text} font-medium px-2 py-1 rounded transition-colors hover:opacity-80`}
              title="Xóa"
            >
              <TrashIcon size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
