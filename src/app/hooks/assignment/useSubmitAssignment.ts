import saveStudentSubmission from "@/app/(dashboard)/data/mutations/submission/save-student-submission.mutation"
import uploadSubmissionFile from "@/app/(dashboard)/data/mutations/submission/upload-submission-file.mutation"
import { useMutation } from "@blitzjs/rpc"

const getAnswersFromWindow = () => {
  return (
    (typeof window !== "undefined" &&
      (
        window as { getAnswers?: () => { questionId: string; answer: unknown }[] }
      ).getAnswers?.()) ||
    []
  )
}

export const useSubmitAssignment = () => {
  const [uploadFile] = useMutation(uploadSubmissionFile)
  const [saveSubmission] = useMutation(saveStudentSubmission)

  const handleSubmit = async (assignmentId: string, files: File[], notes: string) => {
    try {
      const answers = getAnswersFromWindow()

      const uploadedFiles: {
        fileName: string
        objectKey: string
        fileSize?: number
        fileType?: string
      }[] = []

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer()
        const base64 = Buffer.from(arrayBuffer).toString("base64")

        const result = await uploadFile({
          fileName: file.name,
          fileBuffer: base64,
          contentType: file.type,
          filePath: `submissions/${assignmentId}`,
        })

        uploadedFiles.push({
          fileName: file.name,
          objectKey: result.objectKey,
          fileSize: file.size,
          fileType: file.type,
        })
      }

      await saveSubmission({
        assignmentId,
        answers,
        files: uploadedFiles,
        notes,
      })

      alert("Nộp bài thành công!")
      window.location.reload()
    } catch (error) {
      console.error("Error submitting assignment:", error)
      alert("Nộp bài thất bại. Vui lòng thử lại.")
    }
  }

  return { handleSubmit }
}
