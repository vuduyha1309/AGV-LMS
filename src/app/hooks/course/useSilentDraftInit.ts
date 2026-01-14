"use client"

import initCourseDraft from "@/app/(dashboard)/data/mutations/course/init-course-draft.mutation"
import { useMutation } from "@blitzjs/rpc"
import { useCallback, useEffect, useRef, useState } from "react"

interface UseSilentDraftInitOptions {
  initialDraftId?: string | null
  onDraftCreated?: (courseId: string) => void
}

interface UseSilentDraftInitReturn {
  courseId: string | null
  isInitializing: boolean
  isReady: boolean
  initDraft: (title: string) => Promise<string | null>
}

/**
 * Hook to initialize a silent draft course when user starts typing.
 * Supports restoring from URL draftId.
 */
export function useSilentDraftInit(
  options: UseSilentDraftInitOptions = {}
): UseSilentDraftInitReturn {
  const { initialDraftId, onDraftCreated } = options

  const [courseId, setCourseId] = useState<string | null>(initialDraftId ?? null)
  const [isInitializing, setIsInitializing] = useState(false)
  const hasInitializedRef = useRef(!!initialDraftId)

  const [initCourseDraftMutation] = useMutation(initCourseDraft)

  // Set courseId from initialDraftId
  useEffect(() => {
    if (initialDraftId && !courseId) {
      setCourseId(initialDraftId)
      hasInitializedRef.current = true
    }
  }, [initialDraftId, courseId])

  const initDraft = useCallback(
    async (title: string): Promise<string | null> => {
      // Already initialized or in progress
      if (courseId || hasInitializedRef.current) {
        return courseId
      }

      hasInitializedRef.current = true
      setIsInitializing(true)

      try {
        const result = await initCourseDraftMutation({ title })
        setCourseId(result.id)

        // Notify parent to update URL
        onDraftCreated?.(result.id)

        return result.id
      } catch (error) {
        console.error("Failed to create silent draft:", error)
        hasInitializedRef.current = false
        return null
      } finally {
        setIsInitializing(false)
      }
    },
    [courseId, initCourseDraftMutation, onDraftCreated]
  )

  return {
    courseId,
    isInitializing,
    isReady: !!courseId,
    initDraft,
  }
}
