"use client"

import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { ModuleWithLessons } from "@/app/hooks"
import { LessonType } from "@prisma/client"
import { useCallback, useState } from "react"

interface UseAtomicModuleItemOptions {
  module: ModuleWithLessons
}

interface UseAtomicModuleItemReturn {
  // State
  isAddingLesson: boolean
  selectedLessonType: LessonType
  isDeleting: boolean
  isUpdating: boolean
  moduleIndex: number

  // Handlers
  handleTitleBlur: (e: React.FocusEvent<HTMLInputElement>) => Promise<void>
  handleDeleteModule: () => Promise<void>
  handleMoveUp: () => Promise<void>
  handleMoveDown: () => Promise<void>
  handleSelectLessonType: (type: LessonType) => void
  handleSaveLesson: (lessonData: {
    title: string
    type: LessonType
    duration?: number
    content?: string
    videoUrl?: string
    assignmentId?: string | null
  }) => Promise<void>
  handleCancelLesson: () => void
}

export function useAtomicModuleItem({
  module,
}: UseAtomicModuleItemOptions): UseAtomicModuleItemReturn {
  const { updateModule, deleteModule, reorderModules, addLesson, modules } =
    useAtomicCurriculumContext()

  const [isAddingLesson, setIsAddingLesson] = useState(false)
  const [selectedLessonType, setSelectedLessonType] = useState<LessonType>(LessonType.VIDEO)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const moduleIndex = modules.findIndex((m) => m.id === module.id) + 1

  // Handle title blur
  const handleTitleBlur = useCallback(
    async (e: React.FocusEvent<HTMLInputElement>) => {
      const newTitle = e.target.value.trim()
      if (newTitle && newTitle !== module.title) {
        setIsUpdating(true)
        await updateModule(module.id, newTitle)
        setIsUpdating(false)
      }
    },
    [module.id, module.title, updateModule]
  )

  // Handle delete module
  const handleDeleteModule = useCallback(async () => {
    setIsDeleting(true)
    await deleteModule(module.id)
    setIsDeleting(false)
  }, [deleteModule, module.id])

  // Handle move module up
  const handleMoveUp = useCallback(async () => {
    const currentIndex = modules.findIndex((m) => m.id === module.id)
    if (currentIndex <= 0) return

    const newOrder = [...modules.map((m) => m.id)]
    ;[newOrder[currentIndex - 1], newOrder[currentIndex]] = [
      newOrder[currentIndex],
      newOrder[currentIndex - 1],
    ]
    await reorderModules(newOrder)
  }, [modules, module.id, reorderModules])

  // Handle move module down
  const handleMoveDown = useCallback(async () => {
    const currentIndex = modules.findIndex((m) => m.id === module.id)
    if (currentIndex < 0 || currentIndex >= modules.length - 1) return

    const newOrder = [...modules.map((m) => m.id)]
    ;[newOrder[currentIndex], newOrder[currentIndex + 1]] = [
      newOrder[currentIndex + 1],
      newOrder[currentIndex],
    ]
    await reorderModules(newOrder)
  }, [modules, module.id, reorderModules])

  // Handle select lesson type
  const handleSelectLessonType = useCallback((type: LessonType) => {
    setSelectedLessonType(type)
    setIsAddingLesson(true)
  }, [])

  // Handle save lesson
  const handleSaveLesson = useCallback(
    async (lessonData: {
      title: string
      type: LessonType
      duration?: number
      content?: string
      videoUrl?: string
      assignmentId?: string | null
    }) => {
      await addLesson(module.id, {
        title: lessonData.title,
        type: lessonData.type,
        duration: lessonData.duration,
        videoUrl: lessonData.videoUrl,
        assignmentId: lessonData.assignmentId,
      })
      setIsAddingLesson(false)
    },
    [addLesson, module.id]
  )

  // Handle cancel lesson
  const handleCancelLesson = useCallback(() => {
    setIsAddingLesson(false)
  }, [])

  return {
    // State
    isAddingLesson,
    selectedLessonType,
    isDeleting,
    isUpdating,
    moduleIndex,
    // Handlers
    handleTitleBlur,
    handleDeleteModule,
    handleMoveUp,
    handleMoveDown,
    handleSelectLessonType,
    handleSaveLesson,
    handleCancelLesson,
  }
}
