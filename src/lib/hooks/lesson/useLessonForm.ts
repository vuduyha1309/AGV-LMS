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
  courseId: string
  defaultType: LessonType
  defaultValues?: Partial<LessonInput>
  onSave: (data: Omit<LessonInput, "id">) => void
}

export function useLessonForm({
  courseId,
  defaultType,
  defaultValues,
  onSave,
}: UseLessonFormLogicProps) {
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

  // Check if current type is assignment
  const isAssignment = currentType === LessonType.ASSIGNMENT

  // Fetch assignments when type is ASSIGNMENT
  const [assignments] = useQuery(
    getAssignments,
    {
      excludeCourseId: courseId,
      includeAssignmentId: defaultValues?.assignmentId || undefined,
    },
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

  const onSubmit = useCallback(
    (values: LessonInput) => {
      const { title, type, duration, content, videoUrl, assignmentId } = values
      onSave({
        title,
        type,
        duration: duration || undefined,
        content: content || undefined,
        videoUrl: videoUrl || undefined,
        assignmentId: assignmentId || undefined,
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
    // Video input mode
    videoInputMode,
    setVideoInputMode,
  }
}
