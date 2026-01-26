import saveStudentSubmission from "@/app/(dashboard)/data/mutations/submission/save-student-submission.mutation"
import uploadSubmissionFile from "@/app/(dashboard)/data/mutations/submission/upload-submission-file.mutation"
import { SUBMISSION_MESSAGES } from "@/lib/constants/submission.constants"
import { useMutation } from "@blitzjs/rpc"

const getFilesFromWindow = () => {
  return (
    (typeof window !== "undefined" &&
      (window as { getFiles?: () => { questionId: string; files: File[] }[] }).getFiles?.()) ||
    []
  )
}

export const useSubmitAssignment = () => {
  const [uploadFile] = useMutation(uploadSubmissionFile)
  const [saveSubmission] = useMutation(saveStudentSubmission)

  const handleSubmit = async (
    assignmentId: string,
    answers: { questionId: string; answer: unknown }[],
    notes: string,
    lessonId?: string
  ) => {
    try {
      const filesData = getFilesFromWindow()

      const submissionFiles: {
        questionId: string
        fileName: string
        objectKey: string
        fileSize?: number
        fileType?: string
      }[] = []

      // Upload files for each question
      for (const { questionId, files } of filesData) {
        for (const file of files) {
          const arrayBuffer = await file.arrayBuffer()
          const base64 = Buffer.from(arrayBuffer).toString("base64")

          const result = await uploadFile({
            fileName: file.name,
            fileBuffer: base64,
            contentType: file.type,
            filePath: `submissions/${assignmentId}/questions/${questionId}`,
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

      await saveSubmission({
        assignmentId,
        answers,
        files: submissionFiles,
        notes,
        lessonId,
      })

      alert(SUBMISSION_MESSAGES.SUCCESS)
      window.location.reload()
    } catch (error) {
      console.error("Error submitting assignment:", error)
      alert(SUBMISSION_MESSAGES.FAILURE)
    }
  }

  return { handleSubmit }
}
