"use client"

import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/components/shared/component/DashboardCard"
import { FORM_MODE, FormMode } from "@/lib/constants"
import { ReactNode, createContext, useContext, useMemo } from "react"
import { UseFormReturn } from "react-hook-form"

interface BasicInfoContextType {
  form: UseFormReturn<CreateCourseInput>
  mode: FormMode
}

const BasicInfoContext = createContext<BasicInfoContextType | null>(null)

export function useBasicInfoContext() {
  const context = useContext(BasicInfoContext)
  if (!context) {
    throw new Error("useBasicInfoContext must be used within a BasicInfo.Root")
  }
  return context
}

export function BasicInfoRoot({
  form,
  mode = FORM_MODE.CREATE,
  children,
}: {
  form: UseFormReturn<CreateCourseInput>
  mode?: FormMode
  children: ReactNode
}) {
  const value = useMemo(() => ({ form, mode }), [form, mode])

  return (
    <BasicInfoContext.Provider value={value}>
      <DashboardCard className="overflow-hidden border border-border shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
        {children}
      </DashboardCard>
    </BasicInfoContext.Provider>
  )
}
