"use client"

import { Settings } from "@/app/(dashboard)/components/course-form/settings/components/Settings"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { UseFormReturn } from "react-hook-form"

interface SettingsTabProps {
  form: UseFormReturn<CreateCourseInput>
}

export function SettingsTab({ form }: SettingsTabProps) {
  return (
    <Settings.Root form={form}>
      <Settings.Header />
      <Settings.Content />
    </Settings.Root>
  )
}
