"use client"

import { SettingsInput } from "@/app/(dashboard)/components/course-form/settings/SettingsInput"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { SETTINGS_CONFIG } from "@/lib/constants"
import { Control } from "react-hook-form"

export function LogisticsSection({ control }: { control: Control<CreateCourseInput> }) {
  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <SettingsInput
        control={control}
        name="duration"
        label={SETTINGS_CONFIG.duration.label}
        placeholder={SETTINGS_CONFIG.duration.placeholder}
      />
      <SettingsInput
        control={control}
        name="maxStudents"
        label={SETTINGS_CONFIG.maxStudents.label}
        placeholder={SETTINGS_CONFIG.maxStudents.placeholder}
        type="number"
      />
    </div>
  )
}
