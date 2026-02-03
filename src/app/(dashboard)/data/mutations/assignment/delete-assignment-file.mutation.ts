import { deleteFromPrivateBucket } from "@/lib/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const DeleteAssignmentFileSchema = z.object({
  fileId: z.string().uuid(),
  assignmentId: z.string().uuid(),
})

export default resolver.pipe(
  resolver.zod(DeleteAssignmentFileSchema),
  resolver.authorize(),
  async ({ fileId, assignmentId }) => {
    try {
      const file = await db.assignmentFile.findFirst({
        where: {
          id: fileId,
          assignmentId,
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
      await db.assignmentFile.delete({
        where: {
          id: fileId,
        },
      })

      return { success: true, fileId }
    } catch (error) {
      console.error("File deletion error:", error)
      throw new Error("Failed to delete file")
    }
  }
)
