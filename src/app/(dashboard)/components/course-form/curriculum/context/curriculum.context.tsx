"use client"

import { ModuleInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { useCurriculum } from "@/app/hooks/useCurriculum"
import { createContext, ReactNode, useContext } from "react"

type CurriculumContextType = ReturnType<typeof useCurriculum>

const CurriculumContext = createContext<CurriculumContextType | null>(null)

export function CurriculumProvider({
  children,
  initialModules,
}: {
  children: ReactNode
  initialModules?: ModuleInput[]
}) {
  const curriculum = useCurriculum({ initialModules })

  return <CurriculumContext.Provider value={curriculum}>{children}</CurriculumContext.Provider>
}

export function useCurriculumContext() {
  const context = useContext(CurriculumContext)
  if (!context) {
    throw new Error("useCurriculumContext must be used within a CurriculumProvider")
  }
  return context
}
