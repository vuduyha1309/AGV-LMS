interface FileUploadHelper {
  uploadFile: (input: {
    fileName: string
    fileBuffer: string
    contentType: string
    filePath: string
    assignmentId: string
  }) => Promise<{ objectKey: string }>
}

export async function uploadAssignmentFiles(
  files: File[],
  uploadFileMutation: FileUploadHelper["uploadFile"],
  assignmentId: string
) {
  const uploadedFiles = []

  for (const file of files) {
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
  }

  return uploadedFiles
}
