"use client"

import { FormControl, FormField, FormItem, FormLabel } from "@/app/components/ui/form"
import { Switch } from "@/app/components/ui/switch"
import { BaseSettingsFieldProps } from "@/lib/types/course.types"

interface SettingsSwitchProps extends BaseSettingsFieldProps {
  description: string
}

export function SettingsSwitch({ control, name, label, description }: SettingsSwitchProps) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-row items-center justify-between rounded-2xl border border-border p-6 bg-muted/20 hover:border-primary/40 transition-all">
          <div className="space-y-0.5">
            <FormLabel className="text-sm font-bold text-foreground cursor-pointer">
              {label}
            </FormLabel>
            <p className="text-xs text-muted-foreground font-medium">{description}</p>
          </div>
          <FormControl>
            <Switch
              checked={field.value as unknown as boolean}
              onCheckedChange={field.onChange}
              className="data-[state=checked]:bg-primary"
            />
          </FormControl>
        </FormItem>
      )}
    />
  )
}
