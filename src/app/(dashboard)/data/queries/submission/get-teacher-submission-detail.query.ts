"use server"

import { Ctx } from "blitz"
import db from "db"

export default async function getTeacherSubmissionDetail(submissionId: string, _ctx?: Ctx) {
  const submission = await db.submission.findUniqueOrThrow({
    where: { id: submissionId },
    select: {
      id: true,
      status: true,
      score: true,
      feedback: true,
      gradedAt: true,
      submittedAt: true,
      student: {
        select: {
          id: true,
          name: true,
          email: true,
          image: true,
        },
      },
      assignment: {
        select: {
          id: true,
          title: true,
          maxScore: true,
          instructions: true,
          rubric: true,
          AssignmentQuestion: {
            select: {
              id: true,
              question: true,
              content: true,
              answer: true,
              shouldRequireFileUpload: true,
            },
          },
        },
      },
      answers: {
        select: {
          assignmentQuestionId: true,
          answer: true,
        },
      },
      attachments: {
        select: {
          id: true,
          fileName: true,
          objectKey: true,
          fileSize: true,
          fileType: true,
          assignmentQuestionId: true,
        },
      },
    },
  })

  const answersWithFiles = submission.answers.map((ans) => {
    const files = submission.attachments
      .filter((file) => file.assignmentQuestionId === ans.assignmentQuestionId)
      .map((file) => ({
        id: file.id,
        fileName: file.fileName,
        objectKey: file.objectKey,
        fileSize: file.fileSize,
        fileType: file.fileType,
      }))

    return {
      questionId: ans.assignmentQuestionId,
      answer: ans.answer,
      ...(files.length > 0 && { files }),
    }
  })

  return {
    ...submission,
    answers: answersWithFiles,
  }
}
