import uploadSubmissionFile from "@/app/(dashboard)/data/mutations/submission/upload-submission-file.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useEffect, useState } from "react"

interface UploadedFile {
  fileName: string
  fileId: string
}

interface UseAutoUploadFilesProps {
  files: File[]
  submissionId?: string
  assignmentId?: string
  questionId?: string
  isTeacherView?: boolean
}

export function useAutoUploadFiles({
  files,
  submissionId,
  assignmentId,
  questionId,
  isTeacherView,
}: UseAutoUploadFilesProps) {
  const [uploadFile] = useMutation(uploadSubmissionFile)
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])

  useEffect(() => {
    const autoUploadFiles = async () => {
      if (!submissionId || !assignmentId || !questionId || files.length === 0 || isTeacherView) {
        return
      }

      const alreadyUploadedNames = uploadedFiles.map((f) => f.fileName)

      for (const file of files) {
        if (alreadyUploadedNames.includes(file.name)) {
          continue
        }

        try {
          const arrayBuffer = await file.arrayBuffer()
          const base64 = Buffer.from(arrayBuffer).toString("base64")

          const response = await uploadFile({
            fileName: file.name,
            fileBuffer: base64,
            contentType: file.type,
            filePath: `submissions/${assignmentId}/questions/${questionId}`,
            submissionId,
            questionId,
          })

          if (response?.id) {
            setUploadedFiles((prev) => [...prev, { fileName: file.name, fileId: response.id }])
          }
        } catch (error) {
          console.error(`Failed to upload "${file.name}":`, error)
        }
      }
    }

    autoUploadFiles()
  }, [files, submissionId, assignmentId, questionId, isTeacherView, uploadFile, uploadedFiles])

  return { uploadedFiles }
}
