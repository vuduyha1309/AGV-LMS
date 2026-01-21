"use client"

import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { formatFileSize, indexToLetter } from "@/lib/helpers/upload-assignment-files"
import { useEffect, useState } from "react"

const Upload = ASSIGNMENT_PAGE_ICONS.UPLOAD

interface DisplayQuestionProps {
  content: {
    type?: string
    options?: string[]
    body?: string
  } | null
  question: string | null
  questionId?: string
  onAnswerChange?: (answer: unknown) => void
  onFileChange?: (files: File[]) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  shouldRequireFileUpload?: boolean
}

export function DisplaySingleChoice({
  content,
  question,
  questionId,
  onAnswerChange,
  isTeacherView,
  correctAnswer,
}: DisplayQuestionProps) {
  let options: string[] = []

  if (content && typeof content === "object" && "options" in content) {
    const opts = content.options

    if (Array.isArray(opts)) {
      options = opts.filter((opt): opt is string => typeof opt === "string")
    } else if (typeof opts === "object" && opts !== null) {
      // Convert object to array: { A: "...", B: "..." } => ["...", "...", ...]
      options = Object.values(opts).filter((opt): opt is string => typeof opt === "string")
    }
  }

  const radioName = questionId ? `answer-${questionId}` : "answer"
  const correctAnswerValue =
    typeof correctAnswer === "object" && correctAnswer !== null && "value" in correctAnswer
      ? (correctAnswer as { value: string }).value
      : correctAnswer

  if (options.length === 0) {
    return (
      <div className="space-y-3">
        {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-900">
            <span className="font-semibold"> Chưa có tùy chọn:</span> Câu hỏi này chưa có các lựa
            chọn. Vui lòng liên hệ giáo viên.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
      <div className="space-y-2">
        {options.map((option, idx) => {
          const isSelected = correctAnswerValue === option
          const isCorrect = isTeacherView && isSelected
          return (
            <label
              key={idx}
              className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all ${
                isTeacherView
                  ? isCorrect
                    ? "bg-green-50 border-green-300"
                    : "border-gray-200 hover:bg-gray-50"
                  : "border-gray-200 hover:bg-blue-50 hover:border-blue-300"
              }`}
            >
              <input
                type="radio"
                name={radioName}
                value={option}
                onChange={(e) => onAnswerChange?.(e.target.value)}
                disabled={isTeacherView}
                checked={isSelected}
                className="w-4 h-4 flex-shrink-0 accent-primary-blue disabled:cursor-not-allowed"
              />
              <span
                className={`font-semibold flex-shrink-0 min-w-fit ${
                  isCorrect ? "text-green-700" : "text-blue-700"
                }`}
              >
                {indexToLetter(idx)}.
              </span>
              <span className="text-gray-900">{option}</span>
              {isCorrect && (
                <span className="ml-auto text-sm font-semibold text-green-700 bg-green-100 px-2 py-1 rounded">
                  Đúng
                </span>
              )}
            </label>
          )
        })}
      </div>
    </div>
  )
}

export function DisplayFillBlank({
  question,
  onAnswerChange,
  onFileChange,
  isTeacherView,
  correctAnswer,
  shouldRequireFileUpload,
}: DisplayQuestionProps) {
  const [files, setFiles] = useState<File[]>([])
  const [answerValue, setAnswerValue] = useState("")
  const correctAnswerValue =
    typeof correctAnswer === "object" && correctAnswer !== null && "value" in correctAnswer
      ? (correctAnswer as { value: string }).value
      : correctAnswer

  // Load initial answer value when correctAnswer prop changes
  useEffect(() => {
    if (correctAnswerValue && typeof correctAnswerValue === "string") {
      setAnswerValue(correctAnswerValue)
    }
  }, [correctAnswerValue])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles(newFiles)
      onFileChange?.(newFiles)
    }
  }

  const handleAnswerChange = (value: string) => {
    setAnswerValue(value)
    onAnswerChange?.(value)
  }

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index)
    setFiles(newFiles)
    onFileChange?.(newFiles)
  }

  return (
    <div className="space-y-3">
      {question && <p className="font-medium text-gray-900 mb-3">{question}</p>}
      <div>
        <input
          type="text"
          placeholder="Nhập câu trả lời..."
          onChange={(e) => handleAnswerChange(e.target.value)}
          disabled={isTeacherView}
          value={answerValue}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 ${
            isTeacherView
              ? "border-green-300 bg-green-50 focus:ring-green-500 cursor-not-allowed"
              : "border-gray-300 focus:ring-primary-blue"
          }`}
        />
        <div className="space-y-2 mt-2">
          {shouldRequireFileUpload && (
            <p className="text-sm text-blue-700 flex items-center gap-1">
              <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
              Yêu cầu tải file
            </p>
          )}
        </div>
      </div>

      {!isTeacherView && shouldRequireFileUpload && (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-blue transition-colors cursor-pointer group">
          <label className="cursor-pointer flex flex-col items-center gap-2">
            <Upload className="w-6 h-6 text-gray-400 group-hover:text-primary-blue transition-colors" />
            <span className="text-sm font-medium text-gray-600 group-hover:text-primary-blue transition-colors">
              Chọn file hoặc kéo thả file vào đây
            </span>
            <span className="text-xs text-gray-500">PDF, DOC, DOCX, TXT, ZIP...</span>
            <input type="file" multiple onChange={handleFileChange} className="hidden" />
          </label>
        </div>
      )}

      {!isTeacherView && shouldRequireFileUpload && files.length > 0 && (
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
  )
}
