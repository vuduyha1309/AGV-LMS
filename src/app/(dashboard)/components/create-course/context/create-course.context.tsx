"use client"

import { useCourseForm } from "@/lib/hooks/course"
import { createContext, ReactNode, useContext, useMemo } from "react"

// Split Context Types
type CreateCourseDataType = Pick<
  ReturnType<typeof useCourseForm>,
  | "form"
  | "isSubmitting"
  | "error"
  | "courseId"
  | "isCreatingDraft"
  | "isDraftReady"
  | "isLoadingDraft"
  | "initialModules"
  | "refetch"
  | "saveStatus"
  | "lastSavedAt"
>

type CreateCourseActionsType = Pick<
  ReturnType<typeof useCourseForm>,
  "onSubmit" | "handleTitleChange"
>

const CreateCourseDataContext = createContext<CreateCourseDataType | null>(null)
const CreateCourseActionsContext = createContext<CreateCourseActionsType | null>(null)

// Hooks
export function useCreateCourseData() {
  const context = useContext(CreateCourseDataContext)
  if (!context) {
    throw new Error("useCreateCourseData must be used within a CreateCourseProvider")
  }
  return context
}

export function useCreateCourseActions() {
  const context = useContext(CreateCourseActionsContext)
  if (!context) {
    throw new Error("useCreateCourseActions must be used within a CreateCourseProvider")
  }
  return context
}

// Combined Hook for convenience
export function useCreateCourseContext() {
  return { ...useCreateCourseData(), ...useCreateCourseActions() }
}

export function CreateCourseProvider({ children }: { children: ReactNode }) {
  const { onSubmit, handleTitleChange, ...data } = useCourseForm()

  // Memoize Data
  const dataValue = useMemo(() => data, [data])

  // Memoize Actions
  const actionsValue = useMemo(
    () => ({
      onSubmit,
      handleTitleChange,
    }),
    [onSubmit, handleTitleChange]
  )

  return (
    <CreateCourseDataContext.Provider value={dataValue}>
      <CreateCourseActionsContext.Provider value={actionsValue}>
        {children}
      </CreateCourseActionsContext.Provider>
    </CreateCourseDataContext.Provider>
  )
}
