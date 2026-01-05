"use client"

import { SettingsInput } from "@/app/(dashboard)/components/course-form/settings/SettingsInput"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { SETTINGS_CONFIG } from "@/lib/constants"
import { Control } from "react-hook-form"

export function PricingSection({ control }: { control: Control<CreateCourseInput> }) {
  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <SettingsInput
        control={control}
        name="price"
        label={SETTINGS_CONFIG.price.label}
        placeholder={SETTINGS_CONFIG.price.placeholder}
        type="number"
      />
      <SettingsInput
        control={control}
        name="thumbnailUrl"
        label={SETTINGS_CONFIG.thumbnailUrl.label}
        placeholder={SETTINGS_CONFIG.thumbnailUrl.placeholder}
      />
    </div>
  )
}
