"use client"

// import { SettingsInput } from "@/app/(dashboard)/components/course-form/settings/SettingsInput"
import { SettingsInput } from "@/app/(dashboard)/components/course-form/settings/SettingsInput"
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { FormLabelCaps } from "@/app/components/shared/component/FormLabelCaps"
import { ImageUpload } from "@/app/components/shared/component/ImageUpload"
import { FormControl, FormField, FormItem, FormMessage } from "@/app/components/ui/form"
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

      {/* Image Upload */}
      <FormField
        control={control}
        name="imageUrl"
        render={({ field }) => (
          <FormItem className="space-y-2.5">
            <FormLabelCaps asFormLabel>{SETTINGS_CONFIG.imageUrl.label}</FormLabelCaps>
            <FormControl>
              <ImageUpload
                value={field.value || ""}
                onChange={field.onChange}
                onRemove={() => field.onChange("")}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
