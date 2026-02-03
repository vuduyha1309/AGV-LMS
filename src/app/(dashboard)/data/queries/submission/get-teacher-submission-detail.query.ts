"use server"

import { Ctx } from "blitz"
import db from "db"

function groupAttachmentsByQuestion(
  attachments: Array<{
    id: string
    fileName: string
    objectKey: string
    fileSize: number | null
    fileType: string | null
    assignmentQuestionId: string | null
  }>,
  questionIds: Set<string>
) {
  const attachmentsWithoutAnswer = attachments.filter(
    (file) => file.assignmentQuestionId && !questionIds.has(file.assignmentQuestionId)
  )

  return attachmentsWithoutAnswer.reduce((acc, file) => {
    const questionId = file.assignmentQuestionId
    if (questionId) {
      if (!acc[questionId]) {
        acc[questionId] = []
      }
      acc[questionId].push({
        id: file.id,
        fileName: file.fileName,
        objectKey: file.objectKey,
        fileSize: file.fileSize,
        fileType: file.fileType,
      })
    }
    return acc
  }, {} as Record<string, Array<{ id: string; fileName: string; objectKey: string; fileSize: number | null; fileType: string | null }>>)
}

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

  const questionIdsWithAnswers = new Set(submission.answers.map((ans) => ans.assignmentQuestionId))
  const groupedFilesByQuestion = groupAttachmentsByQuestion(
    submission.attachments,
    questionIdsWithAnswers
  )

  Object.entries(groupedFilesByQuestion).forEach(([questionId, files]) => {
    answersWithFiles.push({
      questionId,
      answer: null,
      files,
    })
  })

  return {
    ...submission,
    answers: answersWithFiles,
  }
}
