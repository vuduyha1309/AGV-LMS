"use client"

import { useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { LessonType } from "@prisma/client"
import { useCallback, useMemo, useState } from "react"
import { useForm } from "react-hook-form"

import getAssignments from "@/app/(dashboard)/data/queries/get-assignments.query"
import { LessonInput, LessonInputSchema } from "@/app/(dashboard)/data/schema/create-course.schema"
import { VIDEO_INPUT_MODE, VideoInputMode } from "@/lib/constants"

interface UseLessonFormLogicProps {
  defaultType: LessonType
  defaultValues?: Partial<LessonInput>
  onSave: (data: Omit<LessonInput, "id">) => void
}

export interface PreviewLesson {
  id: string
  title: string
  type: LessonType
  duration: number
  content: string | null
  videoUrl: string | null
}

export function useLessonForm({ defaultType, defaultValues, onSave }: UseLessonFormLogicProps) {
  const [showPreview, setShowPreview] = useState(false)
  const [videoInputMode, setVideoInputMode] = useState<VideoInputMode>(VIDEO_INPUT_MODE.URL)

  const form = useForm<LessonInput>({
    resolver: zodResolver(LessonInputSchema),
    defaultValues: {
      id: "",
      title: defaultValues?.title ?? "",
      type: defaultValues?.type ?? defaultType,
      duration: defaultValues?.duration ?? 0,
      content: defaultValues?.content ?? "",
      videoUrl: defaultValues?.videoUrl ?? "",
      assignmentId: defaultValues?.assignmentId ?? "",
    },
  })

  const currentType = form.watch("type")
  const watchedTitle = form.watch("title")
  const watchedDuration = form.watch("duration")
  const watchedContent = form.watch("content")
  const watchedVideoUrl = form.watch("videoUrl")

  // Check if current type is assignment
  const isAssignment = currentType === LessonType.ASSIGNMENT

  // Fetch assignments when type is ASSIGNMENT
  const [assignments] = useQuery(
    getAssignments,
    {},
    {
      suspense: false,
      enabled: isAssignment,
    }
  )

  // Create assignment options for select
  const assignmentOptions = useMemo(() => {
    if (!assignments) return []
    return assignments.map((a) => ({
      id: a.id,
      title: a.title,
      duration: a.duration,
      tags: a.tags,
    }))
  }, [assignments])

  // Handle assignment selection - auto-fill duration and set assignmentId
  const handleAssignmentSelect = useCallback(
    (assignmentId: string) => {
      const selected = assignments?.find((a) => a.id === assignmentId)
      if (selected) {
        form.setValue("duration", selected.duration ?? undefined)
        form.setValue("assignmentId", selected.id)
      }
    },
    [assignments, form]
  )

  // Toggle preview visibility
  const togglePreview = useCallback(() => {
    setShowPreview((prev) => !prev)
  }, [])

  // Create preview lesson from form values
  const previewLesson: PreviewLesson = useMemo(
    () => ({
      id: "",
      title: watchedTitle || "Tiêu đề bài học",
      type: currentType,
      duration: watchedDuration || 0,
      content: watchedContent || null,
      videoUrl: watchedVideoUrl || null,
    }),
    [watchedTitle, currentType, watchedDuration, watchedContent, watchedVideoUrl]
  )

  const onSubmit = useCallback(
    (values: LessonInput) => {
      onSave({
        title: values.title,
        type: values.type,
        duration: values.duration || undefined,
        content: values.content || undefined,
        videoUrl: values.videoUrl || undefined,
        assignmentId: values.assignmentId || undefined,
      })
    },
    [onSave]
  )

  const handleSaveClick = useCallback(() => {
    form.handleSubmit(onSubmit)()
  }, [form, onSubmit])

  return {
    form,
    currentType,
    handleSaveClick,
    isSubmitting: form.formState.isSubmitting,
    // Assignment related
    isAssignment,
    assignmentOptions,
    handleAssignmentSelect,
    isLoadingAssignments: !assignments && isAssignment,
    // Preview related
    showPreview,
    togglePreview,
    previewLesson,
    // Video input mode
    videoInputMode,
    setVideoInputMode,
  }
}
