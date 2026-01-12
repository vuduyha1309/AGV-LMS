import { MINIO_BUCKET, uploadFile } from "@/app/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import { z } from "zod"

const UploadFileSchema = z.object({
  fileName: z.string(),
  fileBuffer: z.string(),
  contentType: z.string(),
  filePath: z.string().default("assignments"),
})

export default resolver.pipe(
  resolver.zod(UploadFileSchema),
  async ({ fileName, fileBuffer, contentType, filePath }) => {
    try {
      const buffer = Buffer.from(fileBuffer, "base64")
      const objectKey = await uploadFile(fileName, buffer, contentType, filePath)
      return { objectKey, bucket: MINIO_BUCKET }
    } catch (error) {
      console.error("File upload error:", error)
      throw new Error("Failed to upload file")
    }
  }
)
