"use client"

import { useCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"
import { LessonInput, ModuleInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { LessonType } from "@prisma/client"
import { useCallback, useState } from "react"

export function useModuleItem(module: ModuleInput) {
  const [isAddingLesson, setIsAddingLesson] = useState(false)
  const [selectedLessonType, setSelectedLessonType] = useState<LessonType>(LessonType.VIDEO)

  const { addLesson, updateModuleTitle } = useCurriculumContext()

  const handleSelectLessonType = useCallback((type: LessonType) => {
    setSelectedLessonType(type)
    setIsAddingLesson(true)
  }, [])

  const handleSaveLesson = useCallback(
    (lessonData: Omit<LessonInput, "id" | "index">) => {
      addLesson(module.id, lessonData)
      setIsAddingLesson(false)
    },
    [addLesson, module.id]
  )

  const handleCancelLesson = useCallback(() => {
    setIsAddingLesson(false)
  }, [])

  const handleTitleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const newTitle = e.target.value.trim()
      if (newTitle && newTitle !== module.title) {
        updateModuleTitle(module.id, newTitle)
      }
    },
    [module.title, module.id, updateModuleTitle]
  )

  return {
    // State
    isAddingLesson,
    selectedLessonType,
    // Handlers
    handleSelectLessonType,
    handleSaveLesson,
    handleCancelLesson,
    handleTitleBlur,
  }
}
