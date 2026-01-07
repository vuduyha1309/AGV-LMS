"use client"

import { LessonInput, LessonInputSchema } from "@/app/(dashboard)/data/schema/create-course.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { LessonType } from "@prisma/client"
import { useCallback } from "react"
import { useForm } from "react-hook-form"

interface UseLessonFormLogicProps {
  defaultType: LessonType
  defaultValues?: Partial<LessonInput>
  onSave: (data: Omit<LessonInput, "id">) => void
}

export function useLessonForm({ defaultType, defaultValues, onSave }: UseLessonFormLogicProps) {
  const form = useForm<LessonInput>({
    resolver: zodResolver(LessonInputSchema),
    defaultValues: {
      id: "",
      title: defaultValues?.title ?? "",
      type: defaultValues?.type ?? defaultType,
      duration: defaultValues?.duration ?? "",
      content: defaultValues?.content ?? "",
      videoUrl: defaultValues?.videoUrl ?? "",
    },
  })

  const currentType = form.watch("type")

  const onSubmit = useCallback(
    (values: LessonInput) => {
      onSave({
        title: values.title,
        type: values.type,
        duration: values.duration || undefined,
        content: values.content || undefined,
        videoUrl: values.videoUrl || undefined,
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
  }
}
