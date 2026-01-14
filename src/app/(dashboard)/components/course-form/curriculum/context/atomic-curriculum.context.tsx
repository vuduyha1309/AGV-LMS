"use client"

import { createContext, ReactNode, useContext } from "react"

import { ModuleWithLessons, useAtomicCurriculum } from "@/app/hooks"

type AtomicCurriculumContextType = ReturnType<typeof useAtomicCurriculum>

const AtomicCurriculumContext = createContext<AtomicCurriculumContextType | null>(null)

interface AtomicCurriculumProviderProps {
  children: ReactNode
  courseId: string | null
  initialModules?: ModuleWithLessons[]
}

/**
 * Provider for atomic curriculum operations.
 * All module/lesson changes are persisted immediately to DB.
 */
export function AtomicCurriculumProvider({
  children,
  courseId,
  initialModules = [],
}: AtomicCurriculumProviderProps) {
  const curriculum = useAtomicCurriculum({ courseId, initialModules })

  return (
    <AtomicCurriculumContext.Provider value={curriculum}>
      {children}
    </AtomicCurriculumContext.Provider>
  )
}

export function useAtomicCurriculumContext() {
  const context = useContext(AtomicCurriculumContext)
  if (!context) {
    throw new Error("useAtomicCurriculumContext must be used within an AtomicCurriculumProvider")
  }
  return context
}
