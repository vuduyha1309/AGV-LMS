"use client"

import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { FormLabelCaps } from "@/app/components/shared/component/FormLabelCaps"
import { ImageUpload } from "@/app/components/shared/component/ImageUpload"
import { FormControl, FormField, FormItem, FormMessage } from "@/app/components/ui/form"
import { SETTINGS_CONFIG } from "@/lib/constants"
import { Control } from "react-hook-form"

export function ThumbnailSection({ control }: { control: Control<CreateCourseInput> }) {
  return (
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
  )
}
