"use client"

import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { Lesson, LessonType } from "@prisma/client"
import { useCallback, useState } from "react"

interface UseAtomicLessonItemOptions {
  lesson: Lesson
  moduleId: string
}

interface UseAtomicLessonItemReturn {
  // State
  isDeleting: boolean

  // Derived
  typeConfig: (typeof LESSON_TYPE_OPTIONS)[LessonType]
  TypeIcon: (typeof LESSON_TYPE_OPTIONS)[LessonType]["icon"]

  // Handlers
  handleDelete: () => Promise<void>
}

/**
 * Hook for atomic lesson item logic.
 * Tách frontend logic từ AtomicLessonItem component.
 */
export function useAtomicLessonItem({
  lesson,
  moduleId,
}: UseAtomicLessonItemOptions): UseAtomicLessonItemReturn {
  const { deleteLesson } = useAtomicCurriculumContext()
  const [isDeleting, setIsDeleting] = useState(false)

  const typeConfig = LESSON_TYPE_OPTIONS[lesson.type as LessonType] || LESSON_TYPE_OPTIONS.VIDEO
  const TypeIcon = typeConfig.icon

  const handleDelete = useCallback(async () => {
    setIsDeleting(true)
    await deleteLesson(lesson.id, moduleId)
    setIsDeleting(false)
  }, [deleteLesson, lesson.id, moduleId])

  return {
    isDeleting,
    typeConfig,
    TypeIcon,
    handleDelete,
  }
}
