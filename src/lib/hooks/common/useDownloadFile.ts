import getPresignedUrlMutation from "@/app/(dashboard)/data/mutations/submission/get-presigned-url.mutation"
import { UPLOAD_FILE_ERROR_MESSAGES } from "@/lib/constants/assignment.constants"
import { useMutation } from "@blitzjs/rpc"
import { useState } from "react"

export function useDownloadFile() {
  const [downloadingFileId, setDownloadingFileId] = useState<string | null>(null)
  const [getPresignedUrl] = useMutation(getPresignedUrlMutation)

  const handleDownloadFile = async (
    file: {
      id: string
      fileName: string
      objectKey: string
    },
    onError?: (error: Error) => void
  ) => {
    try {
      setDownloadingFileId(file.id)
      const { url } = await getPresignedUrl(file.objectKey)

      const link = document.createElement("a")
      link.href = url
      link.download = file.fileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    } catch (error) {
      const err =
        error instanceof Error ? error : new Error(UPLOAD_FILE_ERROR_MESSAGES.DOWLOAD_FAILED)
      console.error(err)
      onError?.(err)
    } finally {
      setDownloadingFileId(null)
    }
  }

  return {
    downloadingFileId,
    handleDownloadFile,
  }
}
