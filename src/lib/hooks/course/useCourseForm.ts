import { useMutation, useQuery } from "@blitzjs/rpc"
import { zodResolver } from "@hookform/resolvers/zod"
import { CategoryType, CourseLevel, CourseStatus } from "@prisma/client"
import { useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import { useForm, UseFormReturn, useWatch } from "react-hook-form"

import publishCourse from "@/app/(dashboard)/data/queries/assigment/course/publish-course.mutation"
import updateCourseDraft from "@/app/(dashboard)/data/queries/assigment/course/update-course-draft.mutation"
import getCourseEdit from "@/app/(dashboard)/data/queries/course/get-course-edit.query"
import { CreateCourseInput, CreateCourseSchema } from "@/app/(dashboard)/data/schema"
import {
  ARRAY_LENGTH,
  COURSE_EDIT_MESSAGES,
  DRAFT_URL_PARAMS,
  TEACHER_ROUTES,
} from "@/lib/constants"
import { SaveStatus, useAutoSave } from "@/lib/hooks/common"
import { useSilentDraftInit } from "@/lib/hooks/course"
import { ModuleWithLessons } from "@/lib/types/course.types"
import { toast } from "sonner"

interface UseCourseFormReturn {
  form: UseFormReturn<CreateCourseInput>
  isSubmitting: boolean
  onSubmit: () => void
  error: Error | null
  // Silent Draft
  courseId: string | null
  isCreatingDraft: boolean
  isDraftReady: boolean
  isLoadingDraft: boolean
  refetch: () => Promise<void>
  // Initial modules for curriculum
  initialModules: ModuleWithLessons[]
  // Auto-save
  saveStatus: SaveStatus
  lastSavedAt: Date | null
  // Title change handler for silent draft init
  handleTitleChange: (title: string) => Promise<void>
}

// eslint-disable-next-line max-lines-per-function
export function useCourseForm(): UseCourseFormReturn {
  const router = useRouter()
  const searchParams = useSearchParams()

  // Read draftId from URL
  const draftIdFromUrl = searchParams.get(DRAFT_URL_PARAMS.DRAFT_ID)

  const [publishCourseMutation, { isPending: isPublishing }] = useMutation(publishCourse)
  const [updateCourseDraftMutation, { error }] = useMutation(updateCourseDraft)

  // Callback to update URL when draft is created
  const handleDraftCreated = useCallback((newCourseId: string) => {
    const url = TEACHER_ROUTES.COURSES.CREATE_WITH_DRAFT(newCourseId)
    window.history.replaceState({ ...window.history.state, as: url, url }, "", url)
  }, [])

  // Silent Draft
  const {
    courseId,
    isInitializing: isCreatingDraft,
    isReady: isDraftReady,
    initDraft,
  } = useSilentDraftInit({
    initialDraftId: draftIdFromUrl,
    onDraftCreated: handleDraftCreated,
  })

  // Fetch draft data if courseId exists
  const [draftData, { isLoading: isLoadingDraft, refetch }] = useQuery(
    getCourseEdit,
    { courseId: courseId || "" },
    { enabled: !!draftIdFromUrl }
  )

  // Track if form has been initialized with draft data
  const [isFormReady, setIsFormReady] = useState(!draftIdFromUrl)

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

  // Reset form with draft data when loaded
  useEffect(() => {
    if (draftData && !isFormReady) {
      form.reset({
        title: draftData.title,
        description: draftData.description ?? "",
        imageUrl: draftData.imageUrl ?? "",
        status: draftData.status,
        level: draftData.level,
        categoryType: draftData.categoryType,
        modules: [],
        maxStudents: draftData.maxStudents ?? 100,
      })
      setIsFormReady(true)
    }
  }, [draftData, form, isFormReady])

  // useWatch - reactive form values
  const watchedFormData = useWatch({ control: form.control })

  // Auto-save hook - debounce 3s
  const { saveStatus, lastSavedAt } = useAutoSave({
    data: watchedFormData,
    onSave: async (data) => {
      if (!courseId) return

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
    enabled: !!courseId && !isLoadingDraft && isFormReady,
  })

  // Handle title change - trigger silent draft init
  const handleTitleChange = useCallback(
    async (title: string) => {
      if (!courseId && title.length > ARRAY_LENGTH.HAS_ITEMS) {
        await initDraft(title)
      }
    },
    [courseId, initDraft]
  )

  const handleRefetch = useCallback(async () => {
    await refetch()
  }, [refetch])

  // Watch title field and init draft on first input
  useEffect(() => {
    const subscription = form.watch((value, { name }) => {
      if (name === "title" && value.title && !courseId && !draftIdFromUrl) {
        void handleTitleChange(value.title)
      }
    })
    return () => subscription.unsubscribe()
  }, [form, courseId, handleTitleChange, draftIdFromUrl])

  // Submit = Publish course
  const handleSubmit = useCallback(
    async (values: CreateCourseInput) => {
      if (!courseId) {
        toast.error("Đang tạo khóa học, vui lòng đợi...")
        return
      }

      try {
        // Final update before publish - bao gồm status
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

        toast.success(COURSE_EDIT_MESSAGES.CREATE_SUCCESS)
        router.push(TEACHER_ROUTES.COURSES.LIST)
      } catch (error) {
        console.error("Create course error:", error)
        toast.error(COURSE_EDIT_MESSAGES.CREATE_ERROR)
      }
    },
    [updateCourseDraftMutation, publishCourseMutation, router, courseId]
  )

  const onSubmit = useCallback(() => {
    form.handleSubmit(handleSubmit)()
  }, [form, handleSubmit])

  return {
    form,
    isSubmitting: isPublishing || form.formState.isSubmitting || isCreatingDraft,
    onSubmit,
    error,
    // Silent Draft
    courseId,
    isCreatingDraft,
    isDraftReady,
    isLoadingDraft,
    refetch: handleRefetch,
    // Initial modules for curriculum (from draft data)
    initialModules: (draftData?.modules ?? []) as ModuleWithLessons[],
    // Auto-save
    saveStatus,
    lastSavedAt,
    handleTitleChange,
  }
}
