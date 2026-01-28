"use client"

import { useLessonViewerLogic } from "@/lib/hooks/lesson/useLessonViewerLogic"
import { createContext, ReactNode, useContext } from "react"

type LessonViewerContextType = ReturnType<typeof useLessonViewerLogic>

const LessonViewerContext = createContext<LessonViewerContextType | null>(null)

type LessonViewerProviderProps = Parameters<typeof useLessonViewerLogic>[0] & {
  children: ReactNode
}

export function LessonViewerProvider({ children, ...props }: LessonViewerProviderProps) {
  const logic = useLessonViewerLogic(props)

  return <LessonViewerContext.Provider value={logic}>{children}</LessonViewerContext.Provider>
}

export function useLessonViewerContext() {
  const context = useContext(LessonViewerContext)
  if (!context) {
    throw new Error("useLessonViewerContext must be used within a LessonViewerProvider")
  }
  return context
}
