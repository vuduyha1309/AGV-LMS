"use client"

import { useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { AssignmentType, LessonType } from "@prisma/client"
import { useCallback, useMemo } from "react"
import { useForm } from "react-hook-form"

import getAssignments from "@/app/(dashboard)/data/queries/get-assignments.query"
import { LessonInput, LessonInputSchema } from "@/app/(dashboard)/data/schema/create-course.schema"

interface UseLessonFormLogicProps {
  defaultType: LessonType
  defaultValues?: Partial<LessonInput>
  onSave: (data: Omit<LessonInput, "id">) => void
}

// Map LessonType to AssignmentType
const LESSON_TO_ASSIGNMENT_TYPE: Partial<Record<LessonType, AssignmentType>> = {
  [LessonType.QUIZ]: AssignmentType.QUIZ,
  [LessonType.ASSIGNMENT]: AssignmentType.ESSAY,
}

export function useLessonForm({ defaultType, defaultValues, onSave }: UseLessonFormLogicProps) {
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

  // Get assignment type for current lesson type
  const assignmentType = LESSON_TO_ASSIGNMENT_TYPE[currentType]

  // Fetch assignments based on type
  const [assignments] = useQuery(
    getAssignments,
    { type: assignmentType },
    {
      suspense: false,
      enabled: !!assignmentType,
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
        form.setValue("duration", selected.duration)
        form.setValue("assignmentId", selected.id)
      }
    },
    [assignments, form]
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
    // New: assignment related
    assignmentOptions,
    handleAssignmentSelect,
    isLoadingAssignments: !assignments && !!assignmentType,
  }
}
