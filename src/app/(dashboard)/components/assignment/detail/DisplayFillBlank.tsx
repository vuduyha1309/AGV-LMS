"use client"

import { useEffect, useState } from "react"
import { AnswerInput } from "@/app/(dashboard)/components/assignment/detail/AnswerInput"
import { FileListDisplay } from "@/app/(dashboard)/components/assignment/detail/FileListDisplay"
import { FileUploadArea } from "@/app/(dashboard)/components/assignment/detail/FileUploadArea"

export interface DisplayFillBlankProps {
  question: string | null
  onAnswerChange?: (answer: unknown) => void
  onFileChange?: (files: File[]) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  shouldRequireFileUpload?: boolean
}

export function DisplayFillBlank({
  question,
  onAnswerChange,
  onFileChange,
  isTeacherView,
  correctAnswer,
  shouldRequireFileUpload,
}: DisplayFillBlankProps) {
  const [files, setFiles] = useState<File[]>([])
  const [answerValue, setAnswerValue] = useState("")
  const correctAnswerValue =
    typeof correctAnswer === "object" && correctAnswer !== null && "value" in correctAnswer
      ? (correctAnswer as { value: string }).value
      : correctAnswer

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
      <AnswerInput
        value={answerValue}
        question={question}
        isTeacherView={isTeacherView}
        onChange={handleAnswerChange}
      />
      <FileUploadArea
        shouldRequireFileUpload={shouldRequireFileUpload}
        isTeacherView={isTeacherView}
        onFileChange={handleFileChange}
      />
      <FileListDisplay
        files={files}
        isTeacherView={isTeacherView}
        shouldRequireFileUpload={shouldRequireFileUpload}
        onRemoveFile={removeFile}
      />
    </div>
  )
}
