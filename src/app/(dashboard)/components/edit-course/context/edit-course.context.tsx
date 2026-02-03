"use client"

import { useEditCourseForm } from "@/lib/hooks/course"
import { createContext, ReactNode, useContext, useMemo } from "react"

// Split Context Types
type EditCourseDataType = Pick<
  ReturnType<typeof useEditCourseForm>,
  | "form"
  | "isSubmitting"
  | "isLoading"
  | "courseName"
  | "saveStatus"
  | "lastSavedAt"
  | "initialModules"
  | "refetch"
>

type EditCourseActionsType = Pick<ReturnType<typeof useEditCourseForm>, "onSubmit">

const EditCourseDataContext = createContext<EditCourseDataType | null>(null)
const EditCourseActionsContext = createContext<EditCourseActionsType | null>(null)

// Hooks
export function useEditCourseData() {
  const context = useContext(EditCourseDataContext)
  if (!context) {
    throw new Error("useEditCourseData must be used within an EditCourseProvider")
  }
  return context
}

export function useEditCourseActions() {
  const context = useContext(EditCourseActionsContext)
  if (!context) {
    throw new Error("useEditCourseActions must be used within an EditCourseProvider")
  }
  return context
}

// Combined context for convenience in high-level wrappers
export function useEditCourseContext() {
  return { ...useEditCourseData(), ...useEditCourseActions() }
}

export function EditCourseProvider({
  courseId,
  children,
}: {
  courseId: string
  children: ReactNode
}) {
  const { onSubmit, ...data } = useEditCourseForm(courseId)

  // Memoize Data to prevent unnecessary re-renders when actions are stable
  const dataValue = useMemo(() => data, [data])

  // Memoize Actions
  const actionsValue = useMemo(
    () => ({
      onSubmit,
    }),
    [onSubmit]
  )

  return (
    <EditCourseDataContext.Provider value={dataValue}>
      <EditCourseActionsContext.Provider value={actionsValue}>
        {children}
      </EditCourseActionsContext.Provider>
    </EditCourseDataContext.Provider>
  )
}
