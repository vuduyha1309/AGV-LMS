import type { AssignmentFileInput } from "@/app/hooks/useCreateAssignmentForm"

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

  // Duyệt từng file trong danh sách upload
  for (const fileInput of files) {
    // Chuyển đổi File object (Blob) → Buffer (dữ liệu nhị phân)
    const fileBuffer = Buffer.from(await fileInput.file.arrayBuffer())

    // Encode Buffer thành Base64 string để gửi qua network
    const fileBufferBase64 = fileBuffer.toString("base64")

    // Gọi API để upload file lên MinIO
    const { objectKey } = await uploadFileMutation({
      fileName: fileInput.fileName,
      fileBuffer: fileBufferBase64, // Base64 string
      contentType: fileInput.fileType || "application/octet-stream",
      filePath: "assignments", // Folder trong MinIO
    })

    // Lưu metadata của file đã upload
    uploadedFiles.push({
      fileName: fileInput.fileName,
      objectKey, // Link tới file trong MinIO
      fileSize: fileInput.fileSize,
      fileType: fileInput.fileType,
    })
  }

  return uploadedFiles
}
