"use client"

import completeLesson from "@/app/(dashboard)/data/mutations/lesson/complete-lesson.mutation"
import { LessonDetail } from "@/lib/types/course.types"
import { useMutation } from "@blitzjs/rpc"
import { useCallback, useEffect, useState } from "react"

interface UseLessonCompletionProps {
  lesson: LessonDetail | null
  onMarkComplete?: (lessonId: string) => void
}

interface UseLessonCompletionReturn {
  isCompleted: boolean
  isCompleting: boolean
  handleComplete: () => Promise<void>
}

export function useLessonCompletion({
  lesson,
  onMarkComplete,
}: UseLessonCompletionProps): UseLessonCompletionReturn {
  const [completeLessonMutation, { isPending: isCompleting }] = useMutation(completeLesson)

  const [isLocalCompleted, setIsLocalCompleted] = useState(false)

  useEffect(() => {
    setIsLocalCompleted(lesson?.userProgress?.[0]?.isCompleted ?? false)
  }, [lesson?.id, lesson?.userProgress])

  const handleComplete = useCallback(async () => {
    if (!lesson?.id) return

    try {
      await completeLessonMutation({ lessonId: lesson.id })
      setIsLocalCompleted(true)
      onMarkComplete?.(lesson.id)
    } catch (error) {}
  }, [completeLessonMutation, lesson?.id, onMarkComplete])

  return {
    isCompleted: isLocalCompleted,
    isCompleting,
    handleComplete,
  }
}
