"use client"

import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { DashboardCard } from "@/components/shared/component/DashboardCard"
import { createContext, ReactNode, useContext, useMemo } from "react"
import { UseFormReturn } from "react-hook-form"

interface SettingsContextType {
  form: UseFormReturn<CreateCourseInput>
}

const SettingsContext = createContext<SettingsContextType | null>(null)

export function useSettingsContext() {
  const context = useContext(SettingsContext)
  if (!context) {
    throw new Error("useSettingsContext must be used within a Settings.Root")
  }
  return context
}

export function SettingsRoot({
  form,
  children,
}: {
  form: UseFormReturn<CreateCourseInput>
  children: ReactNode
}) {
  const value = useMemo(() => ({ form }), [form])

  return (
    <SettingsContext.Provider value={value}>
      <DashboardCard className="overflow-hidden border-none shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
        {children}
      </DashboardCard>
    </SettingsContext.Provider>
  )
}
