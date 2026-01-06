"use client"

import { useRef, useState } from "react"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"

export function DocumentUpload() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files) {
      setSelectedFiles(Array.from(files))
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemoveFile = (index: number) => {
    setSelectedFiles(selectedFiles.filter((_, i) => i !== index))
  }

  const formatFileSize = (bytes: number) => {
    const mb = bytes / (1024 * 1024)
    return mb.toFixed(2) + " MB"
  }

  return (
    <div className="space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.ppt,.pptx"
        onChange={handleFileSelect}
        className="hidden"
      />
      <div className="border-2 border-dashed border-gray-200 p-6 rounded-[14px] flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col items-center gap-2 text-gray-500">
          <ASSIGNMENT_PAGE_ICONS.UPLOAD className="h-12 w-12" />
          <div className="text-center">
            <p className="text-sm font-medium text-gray-700">Nhấp để tải lên tài liệu</p>
            <p className="text-xs text-gray-600 mt-1">PDF, DOC, DOCX, PPT, PPTX lên đến 10MB</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleButtonClick}
          className="px-3 py-0 text-sm font-medium rounded-[30px] border border-input-border/50 bg-input-bg text-gray-900 hover:border-input-border hover:bg-input-bg/80 transition-colors"
        >
          Chọn tệp
        </button>
      </div>

      {selectedFiles.length > 0 && (
        <div className="space-y-2">
          {selectedFiles.map((file, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg min-h-[56px]"
            >
              <div className="flex items-center gap-3 flex-1">
                <ASSIGNMENT_PAGE_ICONS.FILE_TEXT className="h-4 w-4 text-gray-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                  <p className="text-xs text-gray-600">{formatFileSize(file.size)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveFile(index)}
                className="p-1  rounded-full transition-colors flex-shrink-0 ml-2"
              >
                <ASSIGNMENT_PAGE_ICONS.X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
