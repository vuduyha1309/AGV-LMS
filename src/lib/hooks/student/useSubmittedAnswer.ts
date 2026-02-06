import { extractAnswerValue } from "@/lib/helpers/extract-answer-value"
import { useEffect, useRef, useState } from "react"

export interface SubmittedFileMetadata {
  id?: string
  fileName: string
  objectKey: string
  fileSize?: number | null
  fileType?: string | null
}

interface UseSubmittedAnswerProps {
  correctAnswer?: unknown
  submittedAnswer?: unknown
  isTeacherView?: boolean
}

export function useSubmittedAnswer({
  correctAnswer,
  submittedAnswer,
  isTeacherView,
}: UseSubmittedAnswerProps) {
  const [answerValue, setAnswerValue] = useState("")
  const [previouslyUploadedFiles, setPreviouslyUploadedFiles] = useState<SubmittedFileMetadata[]>(
    []
  )
  const uploadedFilesRef = useRef<Set<string>>(new Set())

  const correctAnswerValue = extractAnswerValue(correctAnswer)

  useEffect(() => {
    // Parse submittedAnswer
    let submittedAnswerValue: string | null = null
    let submittedAnswerFiles: SubmittedFileMetadata[] = []

    if (submittedAnswer && typeof submittedAnswer === "object") {
      const submittedObj = submittedAnswer as {
        questionId?: string
        answer?: unknown
        files?: SubmittedFileMetadata[]
      }
      if ("answer" in submittedObj) {
        submittedAnswerValue = extractAnswerValue(submittedObj.answer)
        submittedAnswerFiles = submittedObj.files || []
      } else {
        submittedAnswerValue = extractAnswerValue(submittedAnswer)
      }
    } else if (typeof submittedAnswer === "string") {
      submittedAnswerValue = submittedAnswer
    }

    // Show submitted answer in student view
    if (!isTeacherView && submittedAnswerValue && typeof submittedAnswerValue === "string") {
      setAnswerValue(submittedAnswerValue)
    } else if (isTeacherView && submittedAnswerValue && typeof submittedAnswerValue === "string") {
      // Grading view: show submitted answer
      setAnswerValue(submittedAnswerValue)
    } else if (isTeacherView && correctAnswerValue && typeof correctAnswerValue === "string") {
      // Detail view: show correct answer (gợi ý chấm bài)
      setAnswerValue(correctAnswerValue)
    }

    // Load previously uploaded files
    if (submittedAnswerFiles.length > 0 && !isTeacherView) {
      setPreviouslyUploadedFiles(submittedAnswerFiles)
      submittedAnswerFiles.forEach((file) => {
        uploadedFilesRef.current.add(file.fileName)
      })
    }
  }, [correctAnswerValue, submittedAnswer, isTeacherView, uploadedFilesRef])

  return {
    answerValue,
    setAnswerValue,
    previouslyUploadedFiles,
    setPreviouslyUploadedFiles,
    uploadedFilesRef,
  }
}
