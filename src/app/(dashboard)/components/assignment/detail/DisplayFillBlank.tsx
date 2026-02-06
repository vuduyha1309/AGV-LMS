"use client"

import { AnswerInput } from "@/app/(dashboard)/components/assignment/detail/AnswerInput"
import { FileListDisplay } from "@/app/(dashboard)/components/assignment/detail/FileListDisplay"
import { FileUploadArea } from "@/app/(dashboard)/components/assignment/detail/FileUploadArea"
import { PreviouslyUploadedFiles } from "@/app/(dashboard)/components/assignment/detail/PreviouslyUploadedFiles"
import { extractAnswerValue } from "@/lib/helpers/extract-answer-value"
import { useAutoUploadFiles } from "@/lib/hooks/student/useAutoUploadFiles"
import { useDeleteSubmissionFile } from "@/lib/hooks/student/useDeleteSubmissionFile"
import { useFileSelection } from "@/lib/hooks/student/useFileSelection"
import { useSubmittedAnswer } from "@/lib/hooks/student/useSubmittedAnswer"

export interface DisplayFillBlankProps {
  question: string | null
  onAnswerChange?: (answer: unknown) => void
  onFileChange?: (files: File[]) => void
  isTeacherView?: boolean
  correctAnswer?: unknown
  submittedAnswer?: unknown
  shouldRequireFileUpload?: boolean
  submissionId?: string
  assignmentId?: string
  questionId?: string
}

export function DisplayFillBlank({
  question,
  onAnswerChange,
  onFileChange,
  isTeacherView,
  correctAnswer,
  submittedAnswer,
  shouldRequireFileUpload,
  submissionId,
  assignmentId,
  questionId,
}: DisplayFillBlankProps) {
  const { answerValue, setAnswerValue, previouslyUploadedFiles, setPreviouslyUploadedFiles } =
    useSubmittedAnswer({
      correctAnswer,
      submittedAnswer,
      isTeacherView,
    })

  const { files, fileError, handleFileChange, removeFile } = useFileSelection({
    maxTotalFiles: 10,
    existingFiles: previouslyUploadedFiles,
    onFileChange,
  })

  const { uploadedFiles } = useAutoUploadFiles({
    files,
    submissionId,
    assignmentId,
    questionId,
    isTeacherView,
  })

  const { handleDeleteFile } = useDeleteSubmissionFile({
    submissionId,
  })

  const handleRemoveFile = async (index: number) => {
    if (index < 0 || index >= files.length) return

    const fileToRemove = files[index]

    // Check if this file was already uploaded
    const uploadedFile = uploadedFiles.find((f) => f.fileName === fileToRemove.name)
    if (uploadedFile) {
      try {
        await handleDeleteFile(uploadedFile.fileId)
      } catch (error) {
        console.error("Failed to delete file from DB:", error)
      }
    }

    // Remove from selected files
    removeFile(index)
  }

  const handleAnswerChange = (value: string) => {
    setAnswerValue(value)
    onAnswerChange?.(value)
  }

  return (
    <div>
      <AnswerInput
        value={answerValue}
        question={question}
        isTeacherView={isTeacherView}
        correctAnswer={extractAnswerValue(correctAnswer) || undefined}
        submittedAnswer={submittedAnswer}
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
          onRemoveFile={handleRemoveFile}
        />
      </div>
      {!isTeacherView && (
        <PreviouslyUploadedFiles
          files={previouslyUploadedFiles}
          submissionId={submissionId}
          onDeleteSuccess={(fileId) => {
            setPreviouslyUploadedFiles(previouslyUploadedFiles.filter((f) => f.id !== fileId))
          }}
        />
      )}
    </div>
  )
}
