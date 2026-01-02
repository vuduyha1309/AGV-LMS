"use client"

import { UseFormReturn } from "react-hook-form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "src/app/components/ui/card"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "src/app/components/ui/form"
import { Input } from "src/app/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "src/app/components/ui/select"
import { Textarea } from "src/app/components/ui/textarea"

// Import Type & Constants
import { CreateCourseInput } from "src/app/(dashboard)/data/schema"
import { CATEGORY_OPTIONS, LEVEL_OPTIONS, STATUS_OPTIONS } from "src/lib/constants"

interface BasicInfoTabProps {
  form: UseFormReturn<CreateCourseInput>
}

// eslint-disable-next-line max-lines-per-function
export function BasicInfoTab({ form }: BasicInfoTabProps) {
  return (
    <Card className="ring-foreground/10 bg-card text-card-foreground flex flex-col border-border shadow-xl shadow-primary/20 rounded-3xl overflow-hidden">
      <CardHeader className="gap-2 rounded-t-xl bg-muted/30 border-b p-4 md:p-8">
        <CardTitle className="font-medium text-lg md:text-xl">Thông Tin Khóa Học</CardTitle>
        <CardDescription className="text-xs md:text-sm">
          Cấu hình các thông tin cơ bản để hiển thị khóa học của bạn.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-4 md:p-8 space-y-6 md:space-y-8">
        {/* Row 1: Title and Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="space-y-2.5">
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Tiêu Đề Khóa Học *
                </FormLabel>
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

          <FormField
            control={form.control}
            name="categoryType"
            render={({ field }) => (
              <FormItem className="space-y-2.5">
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Danh Mục
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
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
        </div>

        {/* Row 2: Level and Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <FormField
            control={form.control}
            name="level"
            render={({ field }) => (
              <FormItem className="space-y-2.5">
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Mức Độ Khó
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Trạng Thái
                </FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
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

        {/* Row 3: Description */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem className="space-y-2.5">
              <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                Tổng Quan Khóa Học
              </FormLabel>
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
    </Card>
  )
}
