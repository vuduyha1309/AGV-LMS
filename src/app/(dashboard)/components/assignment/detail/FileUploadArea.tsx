"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

const Upload = ASSIGNMENT_PAGE_ICONS.UPLOAD

interface FileUploadAreaProps {
  shouldRequireFileUpload?: boolean
  isTeacherView?: boolean
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  error?: string
}

export function FileUploadArea({
  shouldRequireFileUpload,
  isTeacherView,
  onFileChange,
  error,
}: FileUploadAreaProps) {
  if (isTeacherView || !shouldRequireFileUpload) {
    return null
  }

  return (
    <div>
      <div className="space-y-2 mb-3">
        <p className="text-sm text-blue-700 flex items-center gap-1">
          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
          Yêu cầu tải file
        </p>
      </div>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-blue transition-colors cursor-pointer group">
        <label className="cursor-pointer flex flex-col items-center gap-2">
          <Upload className="w-6 h-6 text-gray-400 group-hover:text-primary-blue transition-colors" />
          <span className="text-sm font-medium text-gray-600 group-hover:text-primary-blue transition-colors">
            Chọn file hoặc kéo thả file vào đây
          </span>
          <span className="text-xs text-gray-500">PDF, DOC, DOCX, TXT, ZIP (Tối đa 10MB)</span>
          <input type="file" multiple onChange={onFileChange} className="hidden" />
        </label>
      </div>
      {error && (
        <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}
    </div>
  )
}
