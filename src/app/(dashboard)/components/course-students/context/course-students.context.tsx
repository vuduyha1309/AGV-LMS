"use client"

import { useCourseStudentsLogic } from "@/lib/hooks/course/useCourseStudentsLogic"
import { createContext, ReactNode, useContext } from "react"

type CourseStudentsContextType = ReturnType<typeof useCourseStudentsLogic>

const CourseStudentsContext = createContext<CourseStudentsContextType | null>(null)

interface CourseStudentsProviderProps {
  children: ReactNode
  courseId: string
}

export function CourseStudentsProvider({ children, courseId }: CourseStudentsProviderProps) {
  const logic = useCourseStudentsLogic({ courseId })

  return <CourseStudentsContext.Provider value={logic}>{children}</CourseStudentsContext.Provider>
}

export function useCourseStudentsContext() {
  const context = useContext(CourseStudentsContext)
  if (!context) {
    throw new Error("useCourseStudentsContext must be used within a CourseStudentsProvider")
  }
  return context
}
