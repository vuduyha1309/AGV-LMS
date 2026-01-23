"use client"

import { useMutation, useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { useRouter } from "next/navigation"
import { useCallback, useEffect } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { toast } from "sonner"

import publishCourse from "@/app/(dashboard)/data/mutations/course/publish-course.mutation"
import updateCourseDraft from "@/app/(dashboard)/data/mutations/course/update-course-draft.mutation"
import getCourseEdit from "@/app/(dashboard)/data/queries/course/get-course-edit.query"
import { CreateCourseInput, CreateCourseSchema } from "@/app/(dashboard)/data/schema"
import { SaveStatus, useAutoSave } from "@/lib/hooks/common"
import { COURSE_EDIT_MESSAGES, TEACHER_ROUTES } from "@/lib/constants"
import { ModuleWithLessons } from "@/lib/types/course.types"
import { Route } from "next"

interface UseEditCourseFormReturn {
  form: UseFormReturn<CreateCourseInput>
  isSubmitting: boolean
  isLoading: boolean
  courseName: string
  onSubmit: () => void
  // Auto-save
  saveStatus: SaveStatus
  lastSavedAt: Date | null
  // Initial modules for curriculum
  initialModules: ModuleWithLessons[]
}

// eslint-disable-next-line max-lines-per-function
export function useEditCourseForm(courseId: string): UseEditCourseFormReturn {
  const router = useRouter()
  const [publishCourseMutation, { isPending: isPublishing }] = useMutation(publishCourse)
  const [updateCourseDraftMutation] = useMutation(updateCourseDraft)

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
        modules: [],
      })
    }
  }, [courseData, form])

  // Auto-save hook - debounce 3s
  const { saveStatus, lastSavedAt } = useAutoSave({
    data: form.watch(),
    onSave: async (data) => {
      await updateCourseDraftMutation({
        courseId,
        formData: {
          title: data.title,
          description: data.description,
          categoryType: data.categoryType,
          level: data.level,
          imageUrl: data.imageUrl,
          maxStudents: data.maxStudents,
        },
      })
    },
    enabled: !isLoading,
  })

  // Submit = Final save + publish
  const handleSubmit = useCallback(
    async (values: CreateCourseInput) => {
      try {
        // Final update before publish
        await updateCourseDraftMutation({
          courseId,
          formData: {
            title: values.title,
            description: values.description,
            categoryType: values.categoryType,
            level: values.level,
            imageUrl: values.imageUrl,
            maxStudents: values.maxStudents,
            status: values.status,
          },
        })

        // Publish course với targetStatus từ form
        await publishCourseMutation({ courseId, targetStatus: values.status })

        toast.success(COURSE_EDIT_MESSAGES.UPDATE_SUCCESS)
        router.push(TEACHER_ROUTES.COURSES.VIEW(courseId) as Route)
      } catch (error) {
        console.error("Update course error:", error)
        toast.error(COURSE_EDIT_MESSAGES.UPDATE_ERROR)
      }
    },
    [updateCourseDraftMutation, publishCourseMutation, router, courseId]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    isSubmitting: isPublishing || form.formState.isSubmitting,
    isLoading,
    courseName: courseData?.title ?? "",
    onSubmit,
    // Auto-save
    saveStatus,
    lastSavedAt,
    // Initial modules for curriculum (from course data)
    initialModules: (courseData?.modules ?? []) as ModuleWithLessons[],
  }
}
