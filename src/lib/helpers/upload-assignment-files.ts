import type { AssignmentFileInput } from "@/app/hooks/assignment/useCreateAssignmentForm"

interface FileUploadHelper {
  uploadFile: (input: {
    fileName: string
    fileBuffer: string
    contentType: string
    filePath: string
  }) => Promise<{ objectKey: string }>
}

export async function uploadAssignmentFiles(
  files: AssignmentFileInput[],
  uploadFileMutation: FileUploadHelper["uploadFile"]
) {
  const uploadedFiles = []

  for (const fileInput of files) {
    const fileBuffer = Buffer.from(await fileInput.file.arrayBuffer())
    const fileBufferBase64 = fileBuffer.toString("base64")

    const { objectKey } = await uploadFileMutation({
      fileName: fileInput.fileName,
      fileBuffer: fileBufferBase64,
      contentType: fileInput.fileType || "application/octet-stream",
      filePath: "assignments",
    })

    uploadedFiles.push({
      fileName: fileInput.fileName,
      objectKey,
      fileSize: fileInput.fileSize,
      fileType: fileInput.fileType,
    })
  }

  return uploadedFiles
}
