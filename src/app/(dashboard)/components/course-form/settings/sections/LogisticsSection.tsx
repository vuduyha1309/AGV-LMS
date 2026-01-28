"use client"

import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import { FormLabelCaps } from "@/components/shared/component/FormLabelCaps"
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { SETTINGS_CONFIG, VALIDATION_LIMITS } from "@/lib/constants"
import { Control } from "react-hook-form"

export function LogisticsSection({ control }: { control: Control<CreateCourseInput> }) {
  return (
    <div className="grid gap-6 md:gap-8 md:grid-cols-2">
      <FormField
        control={control}
        name="duration"
        render={({ field }) => (
          <FormItem>
            <FormLabelCaps asFormLabel>{SETTINGS_CONFIG.duration.label}</FormLabelCaps>
            <FormControl>
              <Input
                {...field}
                type="number"
                value={field.value?.toString() ?? ""}
                placeholder={SETTINGS_CONFIG.duration.placeholder}
                className="h-12 rounded-2xl font-bold border-border focus:ring-primary focus:border-primary bg-input/30"
                readOnly
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="maxStudents"
        render={({ field }) => (
          <FormItem>
            <FormLabelCaps asFormLabel>{SETTINGS_CONFIG.maxStudents.label}</FormLabelCaps>
            <FormControl>
              <Input
                {...field}
                type="number"
                value={field.value?.toString() ?? ""}
                placeholder={SETTINGS_CONFIG.maxStudents.placeholder}
                className="h-12 rounded-2xl font-bold border-border focus:ring-primary focus:border-primary bg-input/30"
                min={VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MIN}
                max={VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MAX}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
