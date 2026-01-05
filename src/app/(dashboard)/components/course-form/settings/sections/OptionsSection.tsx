"use client"

import { SettingsSwitch } from "@/app/(dashboard)/components/course-form/settings/SettingsSwitch"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { SETTINGS_CONFIG } from "@/lib/constants"
import { Control } from "react-hook-form"

export function OptionsSection({ control }: { control: Control<CreateCourseInput> }) {
  return (
    <div className="space-y-4">
      <SettingsSwitch
        control={control}
        name="autoEnroll"
        label={SETTINGS_CONFIG.autoEnroll.label}
        description={SETTINGS_CONFIG.autoEnroll.desc}
      />
      <SettingsSwitch
        control={control}
        name="prerequisites"
        label={SETTINGS_CONFIG.prerequisites.label}
        description={SETTINGS_CONFIG.prerequisites.desc}
      />
    </div>
  )
}
