"use client"

import { useAtomicCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/atomic-curriculum.context"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { FORM_MODE, FormMode } from "@/lib/constants"
import { ModuleWithLessons } from "@/lib/hooks"
import { LessonFormData } from "@/lib/types/course.types"
import { Lesson, LessonType } from "@prisma/client"
import { useCallback, useMemo, useState } from "react"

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
  editingLesson: Lesson | null

  // Handlers
  handleTitleBlur: (e: React.FocusEvent<HTMLInputElement>) => Promise<void>
  handleDeleteModule: () => Promise<void>
  handleMoveUp: () => Promise<void>
  handleMoveDown: () => Promise<void>
  handleSelectLessonType: (type: LessonType) => void
  handleSaveLesson: (lessonData: LessonFormData) => Promise<void>
  handleCancelLesson: () => void
  handleEditLesson: (lesson: Lesson) => void
  handleUpdateLesson: (lessonData: LessonFormData) => Promise<void>
  handleCancelEdit: () => void

  // Computed for LessonForm
  formMode: FormMode
  lessonFormDefaultValues: Partial<LessonInput> | undefined
  currentLessonType: LessonType
  handleFormCancel: () => void
  handleFormSave: (data: LessonFormData) => Promise<void>
}

export function useAtomicModuleItem({
  module,
}: UseAtomicModuleItemOptions): UseAtomicModuleItemReturn {
  const { updateModule, deleteModule, reorderModules, addLesson, updateLesson, modules } =
    useAtomicCurriculumContext()

  const [isAddingLesson, setIsAddingLesson] = useState(false)
  const [selectedLessonType, setSelectedLessonType] = useState<LessonType>(LessonType.VIDEO)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null)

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

  // Handle save lesson (create new)
  const handleSaveLesson = useCallback(
    async (lessonData: LessonFormData) => {
      await addLesson(module.id, {
        title: lessonData.title,
        type: lessonData.type,
        duration: lessonData.duration,
        videoUrl: lessonData.videoUrl,
        content: lessonData.content,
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

  // Handle edit lesson
  const handleEditLesson = useCallback((lesson: Lesson) => {
    setEditingLesson(lesson)
    setIsAddingLesson(false)
  }, [])

  // Handle update lesson
  const handleUpdateLesson = useCallback(
    async (lessonData: LessonFormData) => {
      if (!editingLesson) return

      await updateLesson(editingLesson.id, module.id, {
        title: lessonData.title,
        type: lessonData.type,
        duration: lessonData.duration,
        content: lessonData.content,
        videoUrl: lessonData.videoUrl,
        assignmentId: lessonData.assignmentId,
      })
      setEditingLesson(null)
    },
    [editingLesson, module.id, updateLesson]
  )

  // Handle cancel edit
  const handleCancelEdit = useCallback(() => {
    setEditingLesson(null)
  }, [])

  // Computed properties for LessonForm
  const formMode: FormMode = editingLesson ? FORM_MODE.EDIT : FORM_MODE.CREATE

  const lessonFormDefaultValues = useMemo(() => {
    if (!editingLesson) return undefined
    return {
      title: editingLesson.title,
      type: editingLesson.type,
      duration: editingLesson.duration ?? undefined,
      content: editingLesson.content ?? undefined,
      videoUrl: editingLesson.videoUrl ?? undefined,
      assignmentId: editingLesson.assignmentId ?? undefined,
    }
  }, [editingLesson])

  const currentLessonType = editingLesson?.type ?? selectedLessonType
  const handleFormCancel = editingLesson ? handleCancelEdit : handleCancelLesson
  const handleFormSave = editingLesson ? handleUpdateLesson : handleSaveLesson

  return {
    // State
    isAddingLesson,
    selectedLessonType,
    isDeleting,
    isUpdating,
    moduleIndex,
    editingLesson,
    // Handlers
    handleTitleBlur,
    handleDeleteModule,
    handleMoveUp,
    handleMoveDown,
    handleSelectLessonType,
    handleSaveLesson,
    handleCancelLesson,
    handleEditLesson,
    handleUpdateLesson,
    handleCancelEdit,
    // Computed for LessonForm
    formMode,
    lessonFormDefaultValues,
    currentLessonType,
    handleFormCancel,
    handleFormSave,
  }
}
