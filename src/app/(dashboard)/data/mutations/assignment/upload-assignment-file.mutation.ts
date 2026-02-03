import { STORAGE_BUCKETS } from "@/lib/constants"
import { uploadFile } from "@/lib/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UploadFileSchema = z.object({
  fileName: z.string(),
  fileBuffer: z.string(),
  contentType: z.string(),
  filePath: z.string().default("assignments"),
  assignmentId: z.string().uuid(),
})

export default resolver.pipe(
  resolver.zod(UploadFileSchema),
  resolver.authorize(),
  async ({ fileName, fileBuffer, contentType, filePath, assignmentId }) => {
    try {
      const buffer = Buffer.from(fileBuffer, "base64")
      const objectKey = await uploadFile(fileName, buffer, contentType, filePath)

      const assignmentFile = await db.assignmentFile.create({
        data: {
          assignmentId,
          fileName,
          objectKey,
          fileSize: buffer.length,
          fileType: contentType,
        },
      })

      return { objectKey, bucket: STORAGE_BUCKETS.ASSIGNMENT_FILES, fileId: assignmentFile.id }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error"
      throw new Error(`Failed to upload file: ${errorMessage}`)
    }
  }
)
