import { LessonType } from "@prisma/client"

export function isAssignmentLesson(type: LessonType): boolean {
  return type === LessonType.ASSIGNMENT
}

export function isCompletableLesson(type: LessonType): boolean {
  return type === LessonType.VIDEO || type === LessonType.TEXT
}
