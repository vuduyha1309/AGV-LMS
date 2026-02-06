import { deleteFromPrivateBucket } from "@/lib/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const DeleteSubmissionFileSchema = z.object({
  fileId: z.string().uuid(),
  submissionId: z.string().uuid(),
})

export default resolver.pipe(
  resolver.zod(DeleteSubmissionFileSchema),
  resolver.authorize(),
  async ({ fileId, submissionId }) => {
    try {
      const file = await db.submissionFile.findFirst({
        where: {
          id: fileId,
          submissionId,
        },
      })

      if (!file) {
        throw new Error("File not found")
      }

      try {
        await deleteFromPrivateBucket(file.objectKey)
      } catch (error) {
        console.error("Failed to delete file from storage:", error)
      }

      // Delete from database
      await db.submissionFile.delete({
        where: {
          id: fileId,
        },
      })

      return { success: true, fileId }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to delete file"
      throw new Error(errorMessage)
    }
  }
)
