import { useState, useEffect } from "react"
import type { Lesson, Module, Course, LessonType } from "@/lib/types/course"

interface RawCourseData {
  id: string
  title: string
  description: string | null
  modules: Array<{
    id: string
    title: string
    position: number
    lessons: Array<{
      id: string
      title: string
      description: string | null
      type: LessonType
      position: number
      duration: number | null
      content: string | null
    }>
  }>
}

export function useCourseDetail(rawData: RawCourseData | undefined) {
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null)

  useEffect(() => {
    if (!rawData) return

    const modules: Module[] = rawData.modules.map((m) => ({
      id: m.id,
      title: m.title,
      position: m.position,
      lessons: m.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        description: l.description ?? undefined,
        type: l.type,
        position: l.position,
        duration: l.duration ?? undefined,
        content: l.content ?? undefined,
      })),
    }))

    if (modules[0]?.lessons[0]) {
      setCurrentLesson(modules[0].lessons[0])
    }
  }, [rawData])

  const course: Course | null = rawData
    ? {
        id: rawData.id,
        title: rawData.title,
        description: rawData.description ?? undefined,
        modules: rawData.modules.map((m) => ({
          id: m.id,
          title: m.title,
          position: m.position,
          lessons: m.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            description: l.description ?? undefined,
            type: l.type,
            position: l.position,
            duration: l.duration ?? undefined,
            content: l.content ?? undefined,
          })),
        })),
      }
    : null

  return {
    course,
    currentLesson,
    setCurrentLesson,
  }
}
