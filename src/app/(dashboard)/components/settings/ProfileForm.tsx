"use client"

import { UpdateProfileInput } from "@/app/(dashboard)/data/schema/settings.schema"
import { FormControl, FormField, FormItem, FormLabel } from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select"
import { Textarea } from "@/app/components/ui/textarea"
import { LANGUAGE_OPTIONS, SETTINGS_LABELS, TIMEZONE_OPTIONS } from "@/lib/constants"
import { UseFormReturn } from "react-hook-form"

interface ProfileFormProps {
  form: UseFormReturn<UpdateProfileInput>
  email: string
}

// eslint-disable-next-line max-lines-per-function
export function ProfileForm({ form, email }: ProfileFormProps) {
  return (
    <div className="space-y-6">
      {/* Name and Email row */}
      <div className="grid gap-6 md:grid-cols-2">
        <FormField
          control={form.control}
          name="name"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                {SETTINGS_LABELS.PROFILE.FULL_NAME}
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}
                />
              </FormControl>
              {fieldState.error && (
                <p className="text-sm text-destructive">{fieldState.error.message}</p>
              )}
            </FormItem>
          )}
        />

        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
            {SETTINGS_LABELS.PROFILE.EMAIL}
          </label>
          <Input
            value={email}
            disabled
            className="h-11 bg-muted/50 text-muted-foreground border-dashed"
          />
        </div>
      </div>

      {/* Bio */}
      <FormField
        control={form.control}
        name="bio"
        render={({ field, fieldState }) => (
          <FormItem>
            <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
              {SETTINGS_LABELS.PROFILE.BIO}
            </FormLabel>
            <FormControl>
              <Textarea
                {...field}
                placeholder={SETTINGS_LABELS.PROFILE.BIO_PLACEHOLDER}
                className={`min-h-[100px] resize-none ${
                  fieldState.error ? "border-destructive" : ""
                }`}
              />
            </FormControl>
            {fieldState.error && (
              <p className="text-sm text-destructive">{fieldState.error.message}</p>
            )}
          </FormItem>
        )}
      />

      {/* Timezone and Language row */}
      <div className="grid gap-6 md:grid-cols-2">
        <FormField
          control={form.control}
          name="timezone"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                {SETTINGS_LABELS.PROFILE.TIMEZONE}
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {Object.entries(TIMEZONE_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error && (
                <p className="text-sm text-destructive">{fieldState.error.message}</p>
              )}
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="language"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel className="text-xs font-bold uppercase text-muted-foreground tracking-wider">
                {SETTINGS_LABELS.PROFILE.LANGUAGE}
              </FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className={`h-11 ${fieldState.error ? "border-destructive" : ""}`}>
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {Object.entries(LANGUAGE_OPTIONS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {fieldState.error && (
                <p className="text-sm text-destructive">{fieldState.error.message}</p>
              )}
            </FormItem>
          )}
        />
      </div>
    </div>
  )
}
