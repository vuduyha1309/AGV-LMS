"use client"

import { DashboardCard } from "@/app/components/shared/component/DashboardCard"
import { FormLabelCaps } from "@/app/components/shared/component/FormLabelCaps"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card"
import { FormControl, FormField, FormItem, FormMessage } from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select"
import { Textarea } from "@/app/components/ui/textarea"
import { UseFormReturn } from "react-hook-form"

// Import Type & Constants
import { CreateCourseInput } from "@/app/(dashboard)/data/schema"
import {
  CATEGORY_OPTIONS,
  FORM_MODE,
  FormMode,
  LEVEL_OPTIONS,
  STATUS_OPTIONS,
} from "@/lib/constants"

interface BasicInfoTabProps {
  form: UseFormReturn<CreateCourseInput>
  mode?: FormMode
}

// eslint-disable-next-line max-lines-per-function
export function BasicInfoTab({ form, mode = FORM_MODE.CREATE }: BasicInfoTabProps) {
  const isEditMode = mode === FORM_MODE.EDIT

  return (
    <DashboardCard>
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-4 md:p-8">
        <CardTitle className="font-medium text-lg md:text-xl">Thông Tin Khóa Học</CardTitle>
        <CardDescription className="text-xs md:text-sm">
          {isEditMode
            ? "Cấu hình siêu dữ liệu chính cho chương trình này."
            : "Cấu hình các thông tin cơ bản để hiển thị khóa học của bạn."}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Row 1: Title and Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="space-y-2.5">
                <FormLabelCaps asFormLabel>
                  {isEditMode ? "Tên Khóa Học" : "Tiêu Đề Khóa Học *"}
                </FormLabelCaps>
                <FormControl>
                  <Input
                    placeholder="ví dụ: Thành thạo Công nghệ hiện đại"
                    className="h-12 rounded-xl font-bold border-input focus:ring-primary focus:border-background"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Edit mode: Status */}
          {isEditMode && (
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem className="space-y-2.5">
                  <FormLabelCaps asFormLabel>Trạng Thái Xuất Bản</FormLabelCaps>
                  <Select key={field.value} onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="flex h-12 w-full rounded-xl border border-border bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                        <SelectValue placeholder="Chọn trạng thái..." />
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
          )}

          {/* Create mode: Category */}
          {!isEditMode && (
            <FormField
              control={form.control}
              name="categoryType"
              render={({ field }) => (
                <FormItem className="space-y-2.5">
                  <FormLabelCaps asFormLabel>Danh Mục</FormLabelCaps>
                  <Select key={field.value} onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="flex h-12 w-full rounded-xl border border-input bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                        <SelectValue placeholder="Chọn danh mục..." />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="rounded-xl border-border shadow-lg bg-popover">
                      {Object.entries(CATEGORY_OPTIONS).map(([key, label]) => (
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
          )}
        </div>

        {/* Row 2: Level and Status (Create mode only) */}
        {!isEditMode && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem className="space-y-2.5">
                  <FormLabelCaps asFormLabel>Mức Độ Khó</FormLabelCaps>
                  <Select key={field.value} onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="flex h-12 w-full rounded-xl border border-border bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                        <SelectValue placeholder="Chọn mức độ..." />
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
                <FormItem className="space-y-2.5">
                  <FormLabelCaps asFormLabel>Trạng Thái</FormLabelCaps>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className="flex h-12 w-full rounded-xl border border-border bg-background px-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary">
                        <SelectValue placeholder="Chọn trạng thái..." />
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
            <FormItem className="space-y-2.5">
              <FormLabelCaps asFormLabel>
                {isEditMode ? "Tổng Quan Chương Trình" : "Tổng Quan Khóa Học"}
              </FormLabelCaps>
              <FormControl>
                <Textarea
                  placeholder="Viết bản tóm tắt hấp dẫn mô tả những gì sinh viên sẽ học..."
                  className="min-h-[180px] rounded-2xl border-input bg-input/20 p-4 text-sm font-medium  focus-visible:ring-primary resize-none leading-relaxed placeholder:font-normal"
                  {...field}
                  value={field.value ?? ""}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </DashboardCard>
  )
}
