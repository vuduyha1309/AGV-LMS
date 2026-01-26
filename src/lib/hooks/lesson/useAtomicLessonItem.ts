import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { Lesson, LessonType } from "@prisma/client"
import { useCallback, useMemo, useState } from "react"

interface UseAtomicLessonItemOptions {
  lesson: Lesson
  moduleId: string
  isFirst?: boolean
  isLast?: boolean
  onEdit?: (lesson: Lesson) => void
}

interface UseAtomicLessonItemReturn {
  // State
  isDeleting: boolean
  isMoving: boolean

  // Derived
  typeConfig: (typeof LESSON_TYPE_OPTIONS)[LessonType]
  TypeIcon: (typeof LESSON_TYPE_OPTIONS)[LessonType]["icon"]

  // Handlers
  handleDelete: () => Promise<void>
  handleEdit: () => void
  handleMoveUp: () => Promise<void>
  handleMoveDown: () => Promise<void>
}

export function useAtomicLessonItem({
  lesson,
  moduleId,
  isFirst = false,
  isLast = false,
  onEdit,
}: UseAtomicLessonItemOptions): UseAtomicLessonItemReturn {
  const { deleteLesson, reorderLessons, modules } = useAtomicCurriculumContext()
  const [isDeleting, setIsDeleting] = useState(false)
  const [isMoving, setIsMoving] = useState(false)

  const typeConfig = LESSON_TYPE_OPTIONS[lesson.type as LessonType] || LESSON_TYPE_OPTIONS.VIDEO
  const TypeIcon = typeConfig.icon

  // Get current module's lessons
  const currentModule = modules.find((m) => m.id === moduleId)
  const lessons = useMemo(() => currentModule?.lessons || [], [currentModule?.lessons])
  const currentIndex = lessons.findIndex((l: Lesson) => l.id === lesson.id)

  const handleDelete = useCallback(async () => {
    setIsDeleting(true)
    await deleteLesson(lesson.id, moduleId)
    setIsDeleting(false)
  }, [deleteLesson, lesson.id, moduleId])

  const handleEdit = useCallback(() => {
    onEdit?.(lesson)
  }, [lesson, onEdit])

  const handleMoveUp = useCallback(async () => {
    if (isFirst || currentIndex <= 0) return

    setIsMoving(true)
    const newOrder = [...lessons.map((l) => l.id)]
    ;[newOrder[currentIndex - 1], newOrder[currentIndex]] = [
      newOrder[currentIndex],
      newOrder[currentIndex - 1],
    ]
    await reorderLessons(moduleId, newOrder)
    setIsMoving(false)
  }, [isFirst, currentIndex, lessons, moduleId, reorderLessons])

  const handleMoveDown = useCallback(async () => {
    if (isLast || currentIndex >= lessons.length - 1) return

    setIsMoving(true)
    const newOrder = [...lessons.map((l) => l.id)]
    ;[newOrder[currentIndex], newOrder[currentIndex + 1]] = [
      newOrder[currentIndex + 1],
      newOrder[currentIndex],
    ]
    await reorderLessons(moduleId, newOrder)
    setIsMoving(false)
  }, [isLast, currentIndex, lessons, moduleId, reorderLessons])

  return {
    isDeleting,
    isMoving,
    typeConfig,
    TypeIcon,
    handleDelete,
    handleEdit,
    handleMoveUp,
    handleMoveDown,
  }
}
