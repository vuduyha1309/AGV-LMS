import createLessonMutation from "@/app/(dashboard)/data/mutations/lesson/create-lesson.mutation"
import deleteLessonMutation from "@/app/(dashboard)/data/mutations/lesson/delete-lesson.mutation"
import reorderLessonsMutation from "@/app/(dashboard)/data/mutations/lesson/reorder-lessons.mutation"
import updateLessonMutation from "@/app/(dashboard)/data/mutations/lesson/update-lesson.mutation"
import createModuleMutation from "@/app/(dashboard)/data/mutations/module/create-module.mutation"
import deleteModuleMutation from "@/app/(dashboard)/data/mutations/module/delete-module.mutation"
import reorderModulesMutation from "@/app/(dashboard)/data/mutations/module/reorder-modules.mutation"
import updateModuleMutation from "@/app/(dashboard)/data/mutations/module/update-module.mutation"
import { CreateLessonInput, UpdateLessonInput } from "@/app/(dashboard)/data/schema"
import { CURRICULUM_MESSAGES } from "@/lib/constants"
import { ModuleWithLessons } from "@/lib/types/course.types"
import { useMutation } from "@blitzjs/rpc"
import { Lesson, LessonType } from "@prisma/client"
import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

interface UseAtomicCurriculumOptions {
  courseId: string | null
  initialModules?: ModuleWithLessons[]
  onMutationSuccess?: () => Promise<void> | void
}

interface UseAtomicCurriculumReturn {
  modules: ModuleWithLessons[]
  isLoading: boolean

  // Module actions
  addModule: () => Promise<ModuleWithLessons | null>
  updateModule: (moduleId: string, title: string) => Promise<void>
  deleteModule: (moduleId: string) => Promise<void>
  reorderModules: (moduleIds: string[]) => Promise<void>

  // Lesson actions
  addLesson: (moduleId: string, data?: Partial<CreateLessonInput>) => Promise<Lesson | null>
  updateLesson: (
    lessonId: string,
    moduleId: string,
    data: Omit<UpdateLessonInput, "lessonId">
  ) => Promise<void>
  deleteLesson: (lessonId: string, moduleId: string) => Promise<void>
  reorderLessons: (moduleId: string, lessonIds: string[]) => Promise<void>

  // Utils
  getTotalLessons: () => number
  getTotalDuration: () => number
  setModules: React.Dispatch<React.SetStateAction<ModuleWithLessons[]>>
}

// eslint-disable-next-line max-lines-per-function
export function useAtomicCurriculum({
  courseId,
  initialModules = [],
  onMutationSuccess,
}: UseAtomicCurriculumOptions): UseAtomicCurriculumReturn {
  const [modules, setModules] = useState<ModuleWithLessons[]>(initialModules)
  const [isLoading, setIsLoading] = useState(false)

  // Sync initial modules on course change
  useEffect(() => {
    setModules(initialModules)
  }, [initialModules])

  // Mutations
  const [createModule] = useMutation(createModuleMutation)
  const [updateModuleMut] = useMutation(updateModuleMutation)
  const [deleteModuleMut] = useMutation(deleteModuleMutation)
  const [reorderModulesMut] = useMutation(reorderModulesMutation)

  const [createLesson] = useMutation(createLessonMutation)
  const [updateLessonMut] = useMutation(updateLessonMutation)
  const [deleteLessonMut] = useMutation(deleteLessonMutation)
  const [reorderLessonsMut] = useMutation(reorderLessonsMutation)

  // ========== MODULE ACTIONS ==========

  const addModule = useCallback(async (): Promise<ModuleWithLessons | null> => {
    if (!courseId) {
      toast.error("Vui lòng nhập tiêu đề khóa học trước")
      return null
    }

    setIsLoading(true)
    try {
      const newModule = await createModule({
        courseId,
        title: `Mô-đun ${modules.length + 1}`,
      })

      const moduleWithLessons: ModuleWithLessons = {
        ...newModule,
        courseId,
        lessons: newModule.lessons as Lesson[],
      }

      setModules((prev) => [...prev, moduleWithLessons])
      toast.success(CURRICULUM_MESSAGES.MODULE.CREATE_SUCCESS)
      void onMutationSuccess?.()
      return moduleWithLessons
    } catch (error) {
      console.error("Failed to create module:", error)
      toast.error(CURRICULUM_MESSAGES.MODULE.CREATE_ERROR)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [courseId, modules.length, createModule, onMutationSuccess])

  const updateModule = useCallback(
    async (moduleId: string, title: string): Promise<void> => {
      try {
        await updateModuleMut({ moduleId, title })
        setModules((prev) => prev.map((m) => (m.id === moduleId ? { ...m, title } : m)))
        toast.success(CURRICULUM_MESSAGES.MODULE.UPDATE_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to update module:", error)
        toast.error(CURRICULUM_MESSAGES.MODULE.UPDATE_ERROR)
      }
    },
    [updateModuleMut, onMutationSuccess]
  )

  const deleteModule = useCallback(
    async (moduleId: string): Promise<void> => {
      try {
        await deleteModuleMut({ moduleId })
        setModules((prev) => prev.filter((m) => m.id !== moduleId))
        toast.success(CURRICULUM_MESSAGES.MODULE.DELETE_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to delete module:", error)
        toast.error(CURRICULUM_MESSAGES.MODULE.DELETE_ERROR)
      }
    },
    [deleteModuleMut, onMutationSuccess]
  )

  const reorderModules = useCallback(
    async (moduleIds: string[]): Promise<void> => {
      if (!courseId) return

      try {
        await reorderModulesMut({ courseId, moduleIds })
        setModules((prev) => {
          const moduleMap = new Map(prev.map((m) => [m.id, m]))
          return moduleIds
            .map((id) => moduleMap.get(id))
            .filter((m): m is ModuleWithLessons => m !== undefined)
        })
        toast.success(CURRICULUM_MESSAGES.MODULE.REORDER_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to reorder modules:", error)
        toast.error(CURRICULUM_MESSAGES.MODULE.REORDER_ERROR)
      }
    },
    [courseId, reorderModulesMut, onMutationSuccess]
  )

  // ========== LESSON ACTIONS ==========

  const addLesson = useCallback(
    async (moduleId: string, data?: Partial<CreateLessonInput>): Promise<Lesson | null> => {
      setIsLoading(true)
      try {
        const modulee = modules.find((m) => m.id === moduleId)
        const lessonCount = modulee?.lessons.length ?? 0

        const newLesson = await createLesson({
          moduleId,
          title: data?.title ?? `Bài học ${lessonCount + 1}`,
          type: data?.type ?? LessonType.VIDEO,
          duration: data?.duration,
          videoUrl: data?.videoUrl,
          content: data?.content,
          assignmentId: data?.assignmentId,
        })

        setModules((prev) =>
          prev.map((m) =>
            m.id === moduleId ? { ...m, lessons: [...m.lessons, newLesson as Lesson] } : m
          )
        )
        toast.success(CURRICULUM_MESSAGES.LESSON.CREATE_SUCCESS)
        void onMutationSuccess?.()
        return newLesson as Lesson
      } catch (error) {
        console.error("Failed to create lesson:", error)
        toast.error(CURRICULUM_MESSAGES.LESSON.CREATE_ERROR)
        return null
      } finally {
        setIsLoading(false)
      }
    },
    [modules, createLesson, onMutationSuccess]
  )

  const updateLesson = useCallback(
    async (
      lessonId: string,
      moduleId: string,
      data: Omit<UpdateLessonInput, "lessonId">
    ): Promise<void> => {
      try {
        const updatedLesson = await updateLessonMut({ lessonId, ...data })
        setModules((prev) =>
          prev.map((m) =>
            m.id === moduleId
              ? {
                  ...m,
                  lessons: m.lessons.map((l) =>
                    l.id === lessonId ? { ...l, ...updatedLesson } : l
                  ),
                }
              : m
          )
        )
        toast.success(CURRICULUM_MESSAGES.LESSON.UPDATE_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to update lesson:", error)
        toast.error(CURRICULUM_MESSAGES.LESSON.UPDATE_ERROR)
      }
    },
    [updateLessonMut, onMutationSuccess]
  )

  const deleteLesson = useCallback(
    async (lessonId: string, moduleId: string): Promise<void> => {
      try {
        await deleteLessonMut({ lessonId })
        setModules((prev) =>
          prev.map((m) =>
            m.id === moduleId ? { ...m, lessons: m.lessons.filter((l) => l.id !== lessonId) } : m
          )
        )
        toast.success(CURRICULUM_MESSAGES.LESSON.DELETE_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to delete lesson:", error)
        toast.error(CURRICULUM_MESSAGES.LESSON.DELETE_ERROR)
      }
    },
    [deleteLessonMut, onMutationSuccess]
  )

  const reorderLessons = useCallback(
    async (moduleId: string, lessonIds: string[]): Promise<void> => {
      try {
        await reorderLessonsMut({ moduleId, lessonIds })
        setModules((prev) =>
          prev.map((m) => {
            if (m.id !== moduleId) return m
            const lessonMap = new Map(m.lessons.map((l) => [l.id, l]))
            return {
              ...m,
              lessons: lessonIds
                .map((id) => lessonMap.get(id))
                .filter((l): l is Lesson => l !== undefined),
            }
          })
        )
        toast.success(CURRICULUM_MESSAGES.LESSON.REORDER_SUCCESS)
        void onMutationSuccess?.()
      } catch (error) {
        console.error("Failed to reorder lessons:", error)
        toast.error(CURRICULUM_MESSAGES.LESSON.REORDER_ERROR)
      }
    },
    [reorderLessonsMut, onMutationSuccess]
  )

  // ========== UTILS ==========

  const getTotalLessons = useCallback(() => {
    return modules.reduce((total, m) => total + m.lessons.length, 0)
  }, [modules])

  const getTotalDuration = useCallback(() => {
    return modules.reduce((total, m) => {
      return (
        total +
        m.lessons.reduce((lessonTotal, l) => {
          return lessonTotal + (l.duration || 0)
        }, 0)
      )
    }, 0)
  }, [modules])

  return {
    modules,
    isLoading,
    addModule,
    updateModule,
    deleteModule,
    reorderModules,
    addLesson,
    updateLesson,
    deleteLesson,
    reorderLessons,
    getTotalLessons,
    getTotalDuration,
    setModules,
  }
}
