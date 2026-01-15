"use client"

import { Upload } from "lucide-react"
import { useState } from "react"

interface StudentAssignmentSubmissionCardProps {
  onSubmit?: (files: File[], notes: string) => Promise<void>
  isLoading?: boolean
}

export function StudentAssignmentSubmissionCard({
  onSubmit,
  isLoading = false,
}: StudentAssignmentSubmissionCardProps) {
  const [files, setFiles] = useState<File[]>([])
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleSubmit = async () => {
    if (isSubmitting || !onSubmit) return

    setIsSubmitting(true)
    try {
      await onSubmit(files, notes)
      setFiles([])
      setNotes("")
    } finally {
      setIsSubmitting(false)
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
      <div className="space-y-3">
        <h3 className="font-semibold text-gray-900">Nộp bài tập</h3>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-blue transition-colors cursor-pointer group">
          <label className="cursor-pointer flex flex-col items-center gap-2">
            <Upload className="w-8 h-8 text-gray-400 group-hover:text-primary-blue transition-colors" />
            <span className="text-sm font-medium text-gray-600 group-hover:text-primary-blue transition-colors">
              Chọn file hoặc kéo thả file vào đây
            </span>
            <span className="text-xs text-gray-500">PDF, DOC, DOCX, TXT, ZIP...</span>
            <input type="file" multiple onChange={handleFileChange} className="hidden" />
          </label>
        </div>

        {files.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-700">Các file đã chọn:</p>
            <div className="space-y-1">
              {files.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-sm text-gray-900 truncate">{file.name}</span>
                    <span className="text-xs text-gray-500 whitespace-nowrap">
                      ({(file.size / 1024 / 1024).toFixed(2)} MB)
                    </span>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-2 text-xs text-red-600 hover:text-red-700 font-medium"
                  >
                    Xóa
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <label className="block">
          <span className="text-sm font-medium text-gray-900">Ghi chú thêm (Tùy chọn)</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Nhập ghi chú hoặc giải thích về bài tập của bạn..."
            rows={4}
            className="mt-2 w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all resize-none"
          />
        </label>
      </div>

      <div className="flex justify-end gap-3">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isLoading || files.length === 0}
          className="px-6 py-2 bg-primary-blue text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting || isLoading ? "Đang nộp..." : "Nộp bài"}
        </button>
      </div>
    </div>
  )
}
