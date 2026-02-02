import { STORAGE_BUCKETS } from "@/lib/constants"
import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import { uploadFile } from "@/lib/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { z } from "zod"

const UploadSubmissionFileSchema = z.object({
  fileName: z.string(),
  fileBuffer: z.string(),
  contentType: z.string(),
  filePath: z.string().default("submissions"),
  submissionId: z.string().uuid().optional(),
  questionId: z.string().uuid().optional(),
})

export default resolver.pipe(
  resolver.zod(UploadSubmissionFileSchema),
  resolver.authorize(),
  async ({ fileName, fileBuffer, contentType, filePath, submissionId, questionId }) => {
    try {
      const buffer = Buffer.from(fileBuffer, "base64")
      const objectKey = await uploadFile(fileName, buffer, contentType, filePath)

      if (submissionId) {
        await db.submissionFile.create({
          data: {
            submissionId,
            fileName,
            objectKey,
            fileSize: buffer.length,
            fileType: contentType,
            assignmentQuestionId: questionId || null,
          },
        })
      }

      return {
        objectKey,
        bucket: STORAGE_BUCKETS.ASSIGNMENT_FILES,
      }
    } catch (error) {
      console.error("Submission file upload error:", error)
      throw new Error(SUBMISSION_ERROR_MESSAGES.FAILED_TO_UPLOAD_FILE)
    }
  }
)
