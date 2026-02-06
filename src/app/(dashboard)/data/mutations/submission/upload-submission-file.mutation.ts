import { STORAGE_BUCKETS } from "@/lib/constants"
import { SUBMISSION_ERROR_MESSAGES } from "@/lib/constants/submission.constants"
import { uploadFile } from "@/lib/hooks/services/minio"
import { resolver } from "@blitzjs/rpc"
import db from "db"
import { v4 as uuidv4 } from "uuid"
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
      // Add UUID to ensure unique objectKey even for same filename across multiple questions
      const ext = fileName.split(".").pop()
      const nameWithoutExt = fileName.slice(0, -(ext ? ext.length + 1 : 0))
      const uniqueFileName = `${nameWithoutExt}-${uuidv4().slice(0, 8)}.${ext}`
      const objectKey = await uploadFile(uniqueFileName, buffer, contentType, filePath)

      if (submissionId) {
        const createdFile = await db.submissionFile.create({
          data: {
            submissionId,
            fileName,
            objectKey,
            fileSize: buffer.length,
            fileType: contentType,
            assignmentQuestionId: questionId || null,
          },
        })

        return {
          id: createdFile.id,
          objectKey,
          bucket: STORAGE_BUCKETS.ASSIGNMENT_FILES,
        }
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
