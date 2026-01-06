"use client"

import { LessonInput, ModuleInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { useCallback, useState } from "react"

interface UseCurriculumOptions {
  initialModules?: ModuleInput[]
}

interface UseCurriculumReturn {
  modules: ModuleInput[]
  setModules: React.Dispatch<React.SetStateAction<ModuleInput[]>>
  // Module actions
  addModule: () => void
  deleteModule: (moduleId: string) => void
  updateModuleTitle: (moduleId: string, title: string) => void
  moveModuleUp: (moduleId: string) => void
  moveModuleDown: (moduleId: string) => void
  // Lesson actions
  addLesson: (moduleId: string, lessonData: Omit<LessonInput, "id" | "index">) => void
  deleteLesson: (moduleId: string, lessonId: string) => void
  updateLesson: (moduleId: string, lessonId: string, updates: Partial<LessonInput>) => void
  // Utils
  getTotalLessons: () => number
  getTotalDuration: () => number
  reset: () => void
}

// eslint-disable-next-line max-lines-per-function
export function useCurriculum(options?: UseCurriculumOptions): UseCurriculumReturn {
  const [modules, setModules] = useState<ModuleInput[]>(options?.initialModules ?? [])

  // Helper: Reindex modules
  const reindexModules = useCallback((mods: ModuleInput[]): ModuleInput[] => {
    return mods.map((mod, idx) => ({
      ...mod,
      index: idx + 1,
      lessons: mod.lessons.map((lesson, lessonIdx) => ({
        ...lesson,
        index: lessonIdx + 1,
      })),
    }))
  }, [])

  // ========== MODULE ACTIONS ==========

  const addModule = useCallback(() => {
    setModules((prev) => {
      const newModule: ModuleInput = {
        id: crypto.randomUUID(),
        index: prev.length + 1,
        title: `Mô-đun ${prev.length + 1}`,
        lessons: [],
      }
      return [...prev, newModule]
    })
  }, [])

  const deleteModule = useCallback(
    (moduleId: string) => {
      setModules((prev) => {
        const filtered = prev.filter((m) => m.id !== moduleId)
        return reindexModules(filtered)
      })
    },
    [reindexModules]
  )

  const updateModuleTitle = useCallback((moduleId: string, title: string) => {
    setModules((prev) => prev.map((m) => (m.id === moduleId ? { ...m, title } : m)))
  }, [])

  const moveModuleUp = useCallback(
    (moduleId: string) => {
      setModules((prev) => {
        const index = prev.findIndex((m) => m.id === moduleId)
        if (index <= 0) return prev
        const newModules = [...prev]
        ;[newModules[index - 1], newModules[index]] = [newModules[index], newModules[index - 1]]
        return reindexModules(newModules)
      })
    },
    [reindexModules]
  )

  const moveModuleDown = useCallback(
    (moduleId: string) => {
      setModules((prev) => {
        const index = prev.findIndex((m) => m.id === moduleId)
        if (index < 0 || index >= prev.length - 1) return prev
        const newModules = [...prev]
        ;[newModules[index], newModules[index + 1]] = [newModules[index + 1], newModules[index]]
        return reindexModules(newModules)
      })
    },
    [reindexModules]
  )

  // ========== LESSON ACTIONS ==========

  const addLesson = useCallback(
    (moduleId: string, lessonData: Omit<LessonInput, "id" | "index">) => {
      setModules((prev) =>
        prev.map((m) => {
          if (m.id !== moduleId) return m
          const newLesson: LessonInput = {
            ...lessonData,
            id: crypto.randomUUID(),
          }
          return { ...m, lessons: [...m.lessons, newLesson] }
        })
      )
    },
    []
  )

  const deleteLesson = useCallback((moduleId: string, lessonId: string) => {
    setModules((prev) =>
      prev.map((m) => {
        if (m.id !== moduleId) return m
        const filtered = m.lessons.filter((l) => l.id !== lessonId)
        return {
          ...m,
          lessons: filtered.map((l, idx) => ({ ...l, index: idx + 1 })),
        }
      })
    )
  }, [])

  const updateLesson = useCallback(
    (moduleId: string, lessonId: string, updates: Partial<LessonInput>) => {
      setModules((prev) =>
        prev.map((m) => {
          if (m.id !== moduleId) return m
          return {
            ...m,
            lessons: m.lessons.map((l) => (l.id === lessonId ? { ...l, ...updates } : l)),
          }
        })
      )
    },
    []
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
          return lessonTotal + (parseInt(l.duration || "0", 10) || 0)
        }, 0)
      )
    }, 0)
  }, [modules])

  const reset = useCallback(() => {
    setModules(options?.initialModules ?? [])
  }, [options?.initialModules])

  return {
    modules,
    setModules,
    addModule,
    deleteModule,
    updateModuleTitle,
    moveModuleUp,
    moveModuleDown,
    addLesson,
    deleteLesson,
    updateLesson,
    getTotalLessons,
    getTotalDuration,
    reset,
  }
}
