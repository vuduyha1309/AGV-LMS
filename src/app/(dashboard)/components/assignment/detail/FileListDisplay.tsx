"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatFileSize } from "@/lib/helpers/upload-assignment-files"

interface FileListDisplayProps {
  files: File[]
  isTeacherView?: boolean
  shouldRequireFileUpload?: boolean
  onRemoveFile: (index: number) => void | Promise<void>
}

export function FileListDisplay({ files, isTeacherView, onRemoveFile }: FileListDisplayProps) {
  if (isTeacherView || files.length === 0) {
    return null
  }

  const handleRemove = async (index: number) => {
    await onRemoveFile(index)
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-900">Các file đã chọn</h3>
      <div className="space-y-2">
        {files.map((file, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <ASSIGNMENT_PAGE_ICONS.FILE_TEXT className="h-4 w-4 text-gray-500 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                <p className="text-xs text-gray-600">{formatFileSize(file.size)}</p>
              </div>
            </div>
            <button
              onClick={() => handleRemove(index)}
              className="p-1 rounded-md hover:bg-gray-200 transition-colors flex-shrink-0 ml-2"
              title="Xóa"
            >
              <ASSIGNMENT_PAGE_ICONS.X className="h-4 w-4 text-gray-600 hover:text-red-600" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
