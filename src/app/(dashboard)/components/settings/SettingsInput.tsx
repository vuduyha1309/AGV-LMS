"use client"

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import { BaseSettingsFieldProps } from "@/lib/types/course"

interface SettingsInputProps extends BaseSettingsFieldProps {
  placeholder: string
  type?: string
}

export function SettingsInput({
  control,
  name,
  label,
  placeholder,
  type = "text",
}: SettingsInputProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-2">
          <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
            {label}
          </FormLabel>
          <FormControl>
            <Input
              {...field}
              type={type}
              value={field.value?.toString() ?? ""}
              placeholder={placeholder}
              className="h-12 rounded-2xl font-bold border-border focus:ring-primary focus:border-primary bg-input/30"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
