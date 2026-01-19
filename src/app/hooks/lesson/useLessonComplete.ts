"use client"

import completeLesson from "@/app/(dashboard)/data/mutations/lesson/complete-lesson.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useCallback } from "react"
import { toast } from "sonner"

interface UseLessonCompleteProps {
  lessonId: string
  onSuccess?: () => void
}

export function useLessonComplete({ lessonId, onSuccess }: UseLessonCompleteProps) {
  const [completeLessonMutation, { isPending: isCompleting }] = useMutation(completeLesson)

  const handleComplete = useCallback(async () => {
    try {
      await completeLessonMutation({ lessonId })
      toast.success("Đã hoàn thành bài học!")
      onSuccess?.()
    } catch (error) {
      console.error("Complete lesson error:", error)
      toast.error("Có lỗi xảy ra")
    }
  }, [completeLessonMutation, lessonId, onSuccess])

  return {
    handleComplete,
    isCompleting,
  }
}
