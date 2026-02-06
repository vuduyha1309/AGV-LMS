import initStudentSubmission from "@/app/(dashboard)/data/mutations/submission/init-student-submission.mutation"
import saveStudentSubmission from "@/app/(dashboard)/data/mutations/submission/save-student-submission.mutation"
import uploadSubmissionFile from "@/app/(dashboard)/data/mutations/submission/upload-submission-file.mutation"
import { SUBMISSION_MESSAGES } from "@/lib/constants/submission.constants"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

const getFilesFromWindow = () => {
  return (
    (typeof window !== "undefined" &&
      (window as { getFiles?: () => { questionId: string; files: File[] }[] }).getFiles?.()) ||
    []
  )
}

export const useSubmitAssignment = () => {
  const [initSubmission] = useMutation(initStudentSubmission)
  const [uploadFile] = useMutation(uploadSubmissionFile)
  const [saveSubmission] = useMutation(saveStudentSubmission)
  const [showErrorDialog, setShowErrorDialog] = useState(false)
  const [showSuccessDialog, setShowSuccessDialog] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  const handleSubmit = async (
    assignmentId: string,
    answers: { questionId: string; answer: unknown }[],
    notes: string,
    lessonId?: string,
    isAutoSubmit = false
  ) => {
    try {
      // Initialize submission first to get submissionId
      const submission = await initSubmission({
        assignmentId,
        lessonId,
      })
      const submissionId = submission.id

      const filesData = getFilesFromWindow()

      const submissionFiles: {
        questionId: string
        fileName: string
        objectKey: string
        fileSize?: number
        fileType?: string
      }[] = []

      // Upload files for each question with submissionId
      for (const { questionId, files } of filesData) {
        for (const file of files) {
          const arrayBuffer = await file.arrayBuffer()
          const base64 = Buffer.from(arrayBuffer).toString("base64")

          const result = await uploadFile({
            fileName: file.name,
            fileBuffer: base64,
            contentType: file.type,
            filePath: `submissions/${assignmentId}/questions/${questionId}`,
            submissionId, // Now passing actual submissionId
            questionId,
          })

          submissionFiles.push({
            questionId,
            fileName: file.name,
            objectKey: result.objectKey,
            fileSize: file.size,
            fileType: file.type,
          })
        }
      }

      const result = await saveSubmission({
        assignmentId,
        answers,
        files: submissionFiles,
        notes,
        lessonId,
        isAutoSubmit,
      })

      if (!result.success) {
        setErrorMessage(result.error || SUBMISSION_MESSAGES.FAILURE)
        setShowErrorDialog(true)
        return
      }

      setSuccessMessage(SUBMISSION_MESSAGES.SUCCESS)
      setShowSuccessDialog(true)
      setTimeout(() => {
        window.location.reload()
      }, 1500)
    } catch (error) {
      console.error("Error submitting assignment:", error)
      setErrorMessage(error instanceof Error ? error.message : SUBMISSION_MESSAGES.FAILURE)
      setShowErrorDialog(true)
    }
  }

  return {
    handleSubmit,
    showErrorDialog,
    setShowErrorDialog,
    errorMessage,
    showSuccessDialog,
    setShowSuccessDialog,
    successMessage,
  }
}
