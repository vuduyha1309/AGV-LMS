"use client"

import { useGradebookLogic } from "@/lib/hooks/gradebook/useGradebookLogic"
import { createContext, ReactNode, useContext } from "react"

type GradebookContextType = ReturnType<typeof useGradebookLogic>

const GradebookContext = createContext<GradebookContextType | null>(null)

interface GradebookProviderProps {
  children: ReactNode
  courseId: string
}

export function GradebookProvider({ children, courseId }: GradebookProviderProps) {
  const logic = useGradebookLogic({ courseId })

  return (
    <GradebookContext.Provider value={logic}>
      <div className="space-y-6 px-4 lg:px-6">{children}</div>
    </GradebookContext.Provider>
  )
}

export function useGradebookContext() {
  const context = useContext(GradebookContext)
  if (!context) {
    throw new Error("useGradebookContext must be used within a GradebookProvider")
  }
  return context
}
