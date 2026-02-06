import {
  SUBMISSION_ERROR_MESSAGES,
  SUBMISSION_VALIDATION_MESSAGES,
} from "@/lib/constants/submission.constants"
import { resolver } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import db from "db"
import { z } from "zod"

const InitStudentSubmissionSchema = z.object({
  assignmentId: z.string().min(1, SUBMISSION_VALIDATION_MESSAGES.ASSIGNMENT_ID_REQUIRED),
  lessonId: z.string().optional(),
})

export default resolver.pipe(
  resolver.zod(InitStudentSubmissionSchema),
  resolver.authorize(),
  async ({ assignmentId, lessonId: providedLessonId }, ctx) => {
    if (!ctx.session?.userId) {
      throw new Error(SUBMISSION_ERROR_MESSAGES.NOT_AUTHENTICATED)
    }

    const userId = ctx.session.userId

    try {
      // Verify the assignment exists and get its lessons
      const assignment = await db.assignment.findUnique({
        where: { id: assignmentId },
        select: {
          id: true,
          lessons: {
            select: { id: true },
          },
        },
      })

      if (!assignment) {
        throw new Error(`${SUBMISSION_ERROR_MESSAGES.ASSIGNMENT_NOT_FOUND}: ${assignmentId}`)
      }

      const lessonId = providedLessonId || assignment.lessons[0]?.id

      const existingWhere: {
        assignmentId: string
        studentId: string
        lessonId?: string | undefined
      } = {
        assignmentId,
        studentId: userId,
      }
      if (lessonId) existingWhere.lessonId = lessonId

      const existingSubmission = await db.submission.findFirst({
        where: {
          ...existingWhere,
          status: SubmissionStatus.NOT_SUBMITTED,
        },
      })

      if (existingSubmission) {
        return existingSubmission
      }

      // Create new submission with NOT_SUBMITTED status
      const submission = await db.submission.create({
        data: {
          assignmentId,
          studentId: userId,
          lessonId, // Include lesson ID
          status: SubmissionStatus.NOT_SUBMITTED,
          feedback: null,
          score: null,
        },
      })

      return submission
    } catch (error) {
      console.error(SUBMISSION_ERROR_MESSAGES.ERROR_INITIALIZING_SUBMISSION, error)
      throw new Error(
        `${SUBMISSION_ERROR_MESSAGES.FAILED_TO_INITIALIZE_SUBMISSION}: ${
          error instanceof Error ? error.message : String(error)
        }`
      )
    }
  }
)
