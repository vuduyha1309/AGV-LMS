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

  // --- Module Handlers ---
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

  const handleDeleteModule = useCallback(async () => {
    setIsDeleting(true)
    await deleteModule(module.id)
    setIsDeleting(false)
  }, [deleteModule, module.id])

  const handleModuleMove = useCallback(
    async (direction: "up" | "down") => {
      const currentIndex = modules.findIndex((m) => m.id === module.id)
      if (direction === "up" && currentIndex <= 0) return
      if (direction === "down" && (currentIndex < 0 || currentIndex >= modules.length - 1)) return

      const newOrder = [...modules.map((m) => m.id)]
      const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1
      ;[newOrder[currentIndex], newOrder[targetIndex]] = [
        newOrder[targetIndex],
        newOrder[currentIndex],
      ]
      await reorderModules(newOrder)
    },
    [modules, module.id, reorderModules]
  )

  // --- Lesson Handlers ---
  const handleSelectLessonType = useCallback((type: LessonType) => {
    setSelectedLessonType(type)
    setIsAddingLesson(true)
  }, [])

  const handleSaveLesson = useCallback(
    async (data: LessonFormData) => {
      await addLesson(module.id, { ...data })
      setIsAddingLesson(false)
    },
    [addLesson, module.id]
  )

  const handleUpdateLesson = useCallback(
    async (data: LessonFormData) => {
      if (!editingLesson) return
      await updateLesson(editingLesson.id, module.id, { ...data })
      setEditingLesson(null)
    },
    [editingLesson, module.id, updateLesson]
  )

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

  return {
    isAddingLesson,
    selectedLessonType,
    isDeleting,
    isUpdating,
    moduleIndex,
    editingLesson,
    handleTitleBlur,
    handleDeleteModule,
    handleMoveUp: () => handleModuleMove("up"),
    handleMoveDown: () => handleModuleMove("down"),
    handleSelectLessonType,
    handleSaveLesson,
    handleUpdateLesson,
    handleCancelLesson: () => setIsAddingLesson(false),
    handleEditLesson: (lesson: Lesson) => {
      setEditingLesson(lesson)
      setIsAddingLesson(false)
    },
    handleCancelEdit: () => setEditingLesson(null),
    formMode: editingLesson ? FORM_MODE.EDIT : FORM_MODE.CREATE,
    lessonFormDefaultValues,
    currentLessonType: editingLesson?.type ?? selectedLessonType,
    handleFormCancel: editingLesson ? () => setEditingLesson(null) : () => setIsAddingLesson(false),
    handleFormSave: editingLesson ? handleUpdateLesson : handleSaveLesson,
  }
}
