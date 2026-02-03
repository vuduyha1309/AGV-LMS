"use client"

import { useBasicInfoContext } from "@/app/(dashboard)/components/course-form/basic-info/BasicInfoRoot"
import { FormLabelCaps } from "@/components/shared/component/FormLabelCaps"
import { CardContent } from "@/components/ui/card"
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import {
  CATEGORY_OPTIONS,
  FORM_MODE,
  LEVEL_OPTIONS,
  STATUS_OPTIONS,
  VALIDATION_LIMITS,
} from "@/lib/constants"
import { BASIC_INFO_LABELS } from "@/lib/constants/basic-info.constants"

// eslint-disable-next-line max-lines-per-function
export function BasicInfoFields() {
  const { form, mode } = useBasicInfoContext()
  const isEditMode = mode === FORM_MODE.EDIT

  return (
    <CardContent className="p-6 md:p-8 space-y-8">
      {/* Row 1: Title and Category/Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Title */}
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabelCaps asFormLabel>
                {isEditMode
                  ? BASIC_INFO_LABELS.FIELDS.TITLE.LABEL_EDIT
                  : BASIC_INFO_LABELS.FIELDS.TITLE.LABEL_CREATE}
              </FormLabelCaps>
              <FormControl>
                <Input
                  placeholder={BASIC_INFO_LABELS.FIELDS.TITLE.PLACEHOLDER}
                  className="h-12 rounded-xl font-bold border-input focus:ring-primary focus:border-background"
                  {...field}
                  minLength={VALIDATION_LIMITS.COURSE.TITLE_MIN}
                  maxLength={VALIDATION_LIMITS.COURSE.TITLE_MAX}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Status (Edit Mode) or Category (Create Mode) */}
        <FormField
          control={form.control}
          name={isEditMode ? "status" : "categoryType"}
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabelCaps asFormLabel>
                {isEditMode
                  ? BASIC_INFO_LABELS.FIELDS.STATUS.LABEL_EDIT
                  : BASIC_INFO_LABELS.FIELDS.CATEGORY.LABEL}
              </FormLabelCaps>
              <Select key={field.value} onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="flex h-12 w-full rounded-xl border border-border bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                    <SelectValue placeholder={BASIC_INFO_LABELS.FIELDS.STATUS.PLACEHOLDER} />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="rounded-xl border-border shadow-lg bg-popover">
                  {Object.entries(isEditMode ? STATUS_OPTIONS : CATEGORY_OPTIONS).map(
                    ([key, label]) => (
                      <SelectItem
                        key={key}
                        value={key}
                        className="cursor-pointer font-medium py-2.5 focus:bg-primary/10 focus:text-primary"
                      >
                        {label}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Row 2: Level and Status (Create Mode Only) */}
      {!isEditMode && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabelCaps asFormLabel>{BASIC_INFO_LABELS.FIELDS.LEVEL.LABEL}</FormLabelCaps>
                <Select key={field.value} onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="flex h-12 w-full rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder={BASIC_INFO_LABELS.FIELDS.LEVEL.PLACEHOLDER} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-xl border-border shadow-lg bg-popover">
                    {Object.entries(LEVEL_OPTIONS).map(([key, label]) => (
                      <SelectItem
                        key={key}
                        value={key}
                        className="cursor-pointer font-medium py-2.5 focus:bg-primary/10 focus:text-primary"
                      >
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabelCaps asFormLabel>{BASIC_INFO_LABELS.FIELDS.STATUS.LABEL}</FormLabelCaps>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger className="flex h-12 w-full rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                      <SelectValue placeholder={BASIC_INFO_LABELS.FIELDS.STATUS.PLACEHOLDER} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="rounded-xl border-border shadow-lg bg-popover">
                    {Object.entries(STATUS_OPTIONS).map(([key, label]) => (
                      <SelectItem
                        key={key}
                        value={key}
                        className="cursor-pointer font-medium py-2.5 focus:bg-primary/10 focus:text-primary"
                      >
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      )}

      {/* Row 3: Description */}
      <FormField
        control={form.control}
        name="description"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabelCaps asFormLabel>
              {isEditMode
                ? BASIC_INFO_LABELS.FIELDS.DESCRIPTION.LABEL_EDIT
                : BASIC_INFO_LABELS.FIELDS.DESCRIPTION.LABEL_CREATE}
            </FormLabelCaps>
            <FormControl>
              <Textarea
                placeholder={BASIC_INFO_LABELS.FIELDS.DESCRIPTION.PLACEHOLDER}
                className="min-h-[180px] rounded-2xl border-input bg-input/20 p-4 text-sm font-medium  focus-visible:ring-primary resize-none leading-relaxed placeholder:font-normal"
                {...field}
                value={field.value ?? ""}
                maxLength={VALIDATION_LIMITS.COURSE.DESCRIPTION_MAX}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </CardContent>
  )
}
