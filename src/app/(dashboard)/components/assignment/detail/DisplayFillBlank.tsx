"use client"

import { AnswerInput } from "@/app/(dashboard)/components/assignment/detail/AnswerInput"
import { FileListDisplay } from "@/app/(dashboard)/components/assignment/detail/FileListDisplay"
import { FileUploadArea } from "@/app/(dashboard)/components/assignment/detail/FileUploadArea"
import { MAX_FILE_SIZE } from "@/lib/constants/document-upload"
import { useEffect, useState } from "react"

export interface DisplayFillBlankProps {
  question: string | null
  onAnswerChange?: (answer: unknown) => void
  onFileChange?: (files: File[]) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  submittedAnswer?: unknown
  shouldRequireFileUpload?: boolean
  onValidationError?: (message: string) => void
}

export function DisplayFillBlank({
  question,
  onAnswerChange,
  onFileChange,
  isTeacherView,
  correctAnswer,
  submittedAnswer,
  shouldRequireFileUpload,
  onValidationError,
}: DisplayFillBlankProps) {
  const [files, setFiles] = useState<File[]>([])
  const [answerValue, setAnswerValue] = useState("")
  const [fileError, setFileError] = useState<string>("")
  const correctAnswerValue =
    typeof correctAnswer === "object" && correctAnswer !== null && "text" in correctAnswer
      ? (correctAnswer as { text: string }).text
      : typeof correctAnswer === "object" && correctAnswer !== null && "value" in correctAnswer
      ? (correctAnswer as { value: string }).value
      : correctAnswer
  const submittedAnswerValue =
    typeof submittedAnswer === "object" && submittedAnswer !== null && "text" in submittedAnswer
      ? (submittedAnswer as { text: string }).text
      : typeof submittedAnswer === "object" &&
        submittedAnswer !== null &&
        "value" in submittedAnswer
      ? (submittedAnswer as { value: string }).value
      : submittedAnswer

  useEffect(() => {
    if (isTeacherView && submittedAnswerValue && typeof submittedAnswerValue === "string") {
      setAnswerValue(submittedAnswerValue)
    } else if (!isTeacherView && correctAnswerValue && typeof correctAnswerValue === "string") {
      setAnswerValue(correctAnswerValue)
    }
  }, [correctAnswerValue, submittedAnswerValue, isTeacherView])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)

      const oversizeFiles = newFiles.filter((file) => file.size > MAX_FILE_SIZE)
      if (oversizeFiles.length > 0) {
        setFileError(
          `Tệp quá lớn: ${oversizeFiles.map((f) => f.name).join(", ")}. Tối đa 10MB cho mỗi tệp.`
        )
        return
      }

      if (shouldRequireFileUpload && newFiles.length === 0) {
        onValidationError?.("Vui lòng chọn tệp để tải lên")
        setFileError("Vui lòng chọn tệp để tải lên")
        return
      }

      setFileError("")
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
    <div>
      <AnswerInput
        value={answerValue}
        question={question}
        isTeacherView={isTeacherView}
        correctAnswer={typeof correctAnswerValue === "string" ? correctAnswerValue : undefined}
        onChange={handleAnswerChange}
      />
      <div className="mt-3">
        <FileUploadArea
          shouldRequireFileUpload={shouldRequireFileUpload}
          isTeacherView={isTeacherView}
          onFileChange={handleFileChange}
          error={fileError}
        />
      </div>
      <div className="mt-3">
        <FileListDisplay
          files={files}
          isTeacherView={isTeacherView}
          shouldRequireFileUpload={shouldRequireFileUpload}
          onRemoveFile={removeFile}
        />
      </div>
    </div>
  )
}
