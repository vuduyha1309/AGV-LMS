"use client"

import { useMutation, useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useCallback, useEffect } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { toast } from "sonner"

import { useCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"
import updateCourse from "@/app/(dashboard)/data/mutations/course/update-course.mutation"
import getCourseEdit from "@/app/(dashboard)/data/queries/get-course-edit.query"
import { CreateCourseInput, CreateCourseSchema } from "@/app/(dashboard)/data/schema"
import { COURSE_EDIT_MESSAGES } from "@/lib/constants"

interface UseEditCourseFormReturn {
  form: UseFormReturn<CreateCourseInput>
  isSubmitting: boolean
  isLoading: boolean
  courseName: string
  onSubmit: () => void
}

export function useEditCourseForm(courseId: string): UseEditCourseFormReturn {
  const router = useRouter()
  const [updateCourseMutation, { isPending }] = useMutation(updateCourse)
  const { modules, setModules } = useCurriculumContext()

  const [courseData, { isLoading }] = useQuery(
    getCourseEdit,
    { courseId },
    { suspense: false, staleTime: 0 }
  )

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
      // price: 0,
      // autoEnroll: true,
      // prerequisites: false,
    },
  })

  // Populate form when data loads
  useEffect(() => {
    if (courseData) {
      form.reset({
        title: courseData.title,
        description: courseData.description ?? "",
        imageUrl: courseData.imageUrl ?? "",
        status: courseData.status,
        level: courseData.level,
        categoryType: courseData.categoryType,
        maxStudents: courseData.maxStudents ?? 100,
        // price: courseData.price ?? 0,
        // autoEnroll: courseData.isAutoEnroll ?? true,
        // prerequisites: false,
        modules: [],
      })

      // Populate curriculum context
      const moduleData = courseData.modules.map((m, index) => ({
        id: m.id,
        index,
        title: m.title,
        lessons: m.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          type: l.type,
          duration: l.duration ?? undefined,
          content: l.content ?? undefined,
          videoUrl: l.videoUrl ?? undefined,
        })),
      }))
      setModules(moduleData)
    }
  }, [courseData, form, setModules])

  const handleSubmit = useCallback(
    async (values: CreateCourseInput) => {
      try {
        await updateCourseMutation({
          id: courseId,
          ...values,
          modules: modules,
        })
        toast.success(COURSE_EDIT_MESSAGES.UPDATE_SUCCESS)
        router.push(`/teacher/courses/${courseId}`)
      } catch (error) {
        console.error("Update course error:", error)
        toast.error(COURSE_EDIT_MESSAGES.UPDATE_ERROR)
      }
    },
    [updateCourseMutation, modules, router, courseId]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    isSubmitting: isPending || form.formState.isSubmitting,
    isLoading,
    courseName: courseData?.title ?? "",
    onSubmit,
  }
}
