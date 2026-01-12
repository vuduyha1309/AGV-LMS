import { LessonType } from "@prisma/client"

export function isQuizOrAssignment(type: LessonType): boolean {
  return type === LessonType.QUIZ || type === LessonType.ASSIGNMENT
}

export function isCompletableLesson(type: LessonType): boolean {
  return type === LessonType.VIDEO || type === LessonType.TEXT
}
