"use client"

import { useMutation } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useCallback } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { toast } from "sonner"

import createCourse from "@/app/(dashboard)/data/mutations/create-course.mutation"
import { CreateCourseInput, CreateCourseSchema } from "@/app/(dashboard)/data/schema"
import { useCurriculum } from "@/app/hooks/useCurriculum"

interface UseCourseFormReturn {
  form: UseFormReturn<CreateCourseInput>
  curriculum: ReturnType<typeof useCurriculum>
  isSubmitting: boolean
  onSubmit: () => void
}

export function useCourseForm(): UseCourseFormReturn {
  const router = useRouter()
  const [createCourseMutation, { isPending }] = useMutation(createCourse)
  const curriculum = useCurriculum()

  const form = useForm<CreateCourseInput>({
    resolver: zodResolver(CreateCourseSchema),
    defaultValues: {
      title: "",
      description: "",
      imageUrl: "",
      status: CourseStatus.DRAFT,
      level: CourseLevel.BEGINNER,
      categoryType: CategoryType.OTHER,
      modules: [],
      maxStudents: 100,
      price: 0,
      autoEnroll: true,
      prerequisites: false,
    },
  })

  const handleSubmit = useCallback(
    async (values: CreateCourseInput) => {
      try {
        const dataToSubmit: CreateCourseInput = {
          ...values,
          modules: curriculum.modules,
        }

        await createCourseMutation(dataToSubmit)
        toast.success("Tạo khóa học thành công!")
        router.push(`/teacher/courses`)
      } catch (error) {
        console.error("Create course error:", error)
        toast.error("Có lỗi xảy ra khi tạo khóa học")
      }
    },
    [createCourseMutation, curriculum.modules, router]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    curriculum,
    isSubmitting: isPending || form.formState.isSubmitting,
    onSubmit,
  }
}
