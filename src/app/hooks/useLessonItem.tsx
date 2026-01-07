"use client"

import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { useCallback, useState } from "react"

interface UseLessonItemLogicProps {
  lesson: LessonInput
  onUpdate: (updates: Partial<LessonInput>) => void
}

export function useLessonItem({ lesson, onUpdate }: UseLessonItemLogicProps) {
  const [isEditing, setIsEditing] = useState(false)

  const typeOption = LESSON_TYPE_OPTIONS[lesson.type]
  const TypeIcon = typeOption?.icon

  const enableEditing = useCallback(() => setIsEditing(true), [])

  const handleTitleChange = useCallback(
    (e: React.FocusEvent<HTMLInputElement>) => {
      const newTitle = e.target.value.trim()
      if (newTitle && newTitle !== lesson.title) {
        onUpdate({ title: newTitle })
      }
      setIsEditing(false)
    },
    [lesson.title, onUpdate]
  )

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.currentTarget.blur()
    }
    if (e.key === "Escape") {
      setIsEditing(false)
    }
  }, [])

  return {
    isEditing,
    TypeIcon,
    typeLabel: typeOption?.label,
    enableEditing,
    handleTitleChange,
    handleKeyDown,
  }
}
