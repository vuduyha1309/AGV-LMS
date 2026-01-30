interface FileUploadHelper {
  uploadFile: (input: {
    fileName: string
    fileBuffer: string
    contentType: string
    filePath: string
    assignmentId: string
  }) => Promise<{ objectKey: string }>
}
/**
 * Format file size to human-readable format (MB, KB, etc.)
 */
export const formatFileSize = (bytes: number, decimals = 2): string => {
  if (bytes === 0) return "0 Bytes"
  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return (
    Math.round((bytes / Math.pow(k, i)) * Math.pow(10, decimals)) / Math.pow(10, decimals) +
    " " +
    sizes[i]
  )
}
export async function uploadAssignmentFiles(
  files: File[],
  uploadFileMutation: FileUploadHelper["uploadFile"],
  assignmentId: string
) {
  const uploadedFiles = []

  for (const file of files) {
    try {
      const fileBuffer = Buffer.from(await file.arrayBuffer())
      const fileBufferBase64 = fileBuffer.toString("base64")

      const { objectKey } = await uploadFileMutation({
        fileName: file.name,
        fileBuffer: fileBufferBase64,
        contentType: file.type || "application/octet-stream",
        filePath: "assignments",
        assignmentId,
      })

      uploadedFiles.push({
        fileName: file.name,
        objectKey,
        fileSize: file.size,
        fileType: file.type || "application/octet-stream",
      })
    } catch (error) {
      throw error
    }
  }

  return uploadedFiles
}

//convert index to letter (0 -> A, 1 -> B, 2 -> C, etc.)

export const indexToLetter = (index: number): string => {
  return String.fromCharCode(65 + index)
}

//convert letter to index (A -> 0, B -> 1, C -> 2, etc.)
export const letterToIndex = (letter: string): number => {
  const upperLetter = letter.toUpperCase()
  return upperLetter.charCodeAt(0) - 65
}
