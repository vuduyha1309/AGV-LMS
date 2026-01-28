import { updateEnrollmentsAfterLessons } from "@/lib/hooks/services/enrollment.service"
import { SubmissionStatus } from "@prisma/client"
import db from "db"

export class SubmissionService {
  static async saveSubmission(
    submissionId: string,
    studentId: string,
    input: {
      answers: { questionId: string; answer: unknown }[]
      files: {
        questionId?: string
        fileName: string
        objectKey: string
        fileSize?: number
        fileType?: string
      }[]
      lessons: { id: string }[]
    }
  ) {
    return db.$transaction(async (tx) => {
      // 1. Mark submission as submitted
      const updatedSubmission = await tx.submission.update({
        where: { id: submissionId },
        data: {
          status: SubmissionStatus.SUBMITTED,
          submittedAt: new Date(),
        },
      })

      // 2. Save student answers
      if (input.answers.length > 0) {
        await tx.submissionAnswer.deleteMany({
          where: { submissionId: updatedSubmission.id },
        })

        await tx.submissionAnswer.createMany({
          data: input.answers.map((answer) => ({
            submissionId: updatedSubmission.id,
            assignmentQuestionId: answer.questionId,
            answer: JSON.parse(JSON.stringify(answer.answer)),
          })),
        })
      }

      // 3. Save submission files
      if (input.files.length > 0) {
        await tx.submissionFile.createMany({
          data: input.files.map((file) => ({
            submissionId: updatedSubmission.id,
            assignmentQuestionId: file.questionId || null,
            fileName: file.fileName,
            objectKey: file.objectKey,
            fileSize: file.fileSize,
            fileType: file.fileType,
          })),
        })
      }

      // 4. Update lesson progress
      if (input.lessons.length > 0) {
        for (const lesson of input.lessons) {
          await tx.userProgress.upsert({
            where: {
              studentId_lessonId: {
                studentId,
                lessonId: lesson.id,
              },
            },
            update: {
              isCompleted: true,
              completedAt: new Date(),
            },
            create: {
              studentId,
              lessonId: lesson.id,
              isCompleted: true,
              completedAt: new Date(),
            },
          })
        }

        const lessonIds = input.lessons.map((l) => l.id)
        await updateEnrollmentsAfterLessons(tx, studentId, lessonIds)
      }

      return updatedSubmission
    })
  }
}
