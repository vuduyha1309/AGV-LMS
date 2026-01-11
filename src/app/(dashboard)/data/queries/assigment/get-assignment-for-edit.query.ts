"use server"

import type { QuizQuestion } from "@/lib/types/assignment.types"
import db from "db"

export default async function getAssignmentForEdit(assignmentId: string) {
  const assignment = await db.assignment.findUniqueOrThrow({
    where: { id: assignmentId },
    include: {
      attachments: true,
      AssignmentQuestion: true,
    },
  })

  return {
    id: assignment.id,
    title: assignment.title,
    description: assignment.description,
    instructions: assignment.instructions,
    duration: assignment.duration,
    maxScore: assignment.maxScore,
    assignmentType: assignment.assignmentType,
    assignmentStatus: assignment.assignmentStatus,
    tags: assignment.tags,
    rubric: assignment.rubric,
    canSubmitLate: assignment.canSubmitLate,
    shouldRequireFileUpload: assignment.shouldRequireFileUpload,

    files: assignment.attachments.map((file) => ({
      id: file.id,
      fileName: file.fileName,
      objectKey: file.objectKey,
      fileSize: file.fileSize,
      fileType: file.fileType,
    })),

    questions: assignment.AssignmentQuestion.map((q) => {
      let type: "fill-blank" | "single-choice" = "fill-blank"
      if (q.content && typeof q.content === "object" && "type" in q.content) {
        type = "single-choice"
      }

      return {
        id: q.id,
        question: q.question,
        content: type === "single-choice" ? q.content : String(q.content || ""),
        answer: String(q.answer || ""),
        type,
      } as const
    }) as QuizQuestion[],
  }
}

export type AssignmentForEdit = Awaited<ReturnType<typeof getAssignmentForEdit>>
