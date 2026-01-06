"use client"

import { LessonType } from "@prisma/client"
import { ChevronLeft, Eye } from "lucide-react"

import { LessonTypeSelector } from "@/app/(dashboard)/components/course-form/curriculum/LessonTypeSelector"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "@/app/components/ui/button"
import { Checkbox } from "@/app/components/ui/checkbox"
import { Label } from "@/app/components/ui/label"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/app/components/ui/form"
import { Input } from "@/app/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select"
import { Textarea } from "@/app/components/ui/textarea"
import { useLessonForm } from "@/app/hooks/useLessonForm"

interface LessonFormProps {
  defaultType?: LessonType
  defaultValues?: Partial<LessonInput>
  onCancel: () => void
  onSave: (data: Omit<LessonInput, "id">) => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonForm({
  defaultType = LessonType.VIDEO,
  defaultValues,
  onCancel,
  onSave,
}: LessonFormProps) {
  const { form, currentType, handleSaveClick, isSubmitting } = useLessonForm({
    defaultType,
    defaultValues,
    onSave,
  })

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onCancel}
          className="rounded-full size-9 hover:bg-muted text-muted-foreground"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-black tracking-tight">Tạo Bài Học Mới</h2>
          <p className="text-sm text-muted-foreground font-medium mt-1">
            Thiết kế nội dung bài học cho khóa học của bạn
          </p>
        </div>
      </div>

      <Form {...form}>
        <div className="space-y-5">
          {/* Title */}
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Tiêu đề bài học *
                </FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Nhập tiêu đề bài học" className="bg-input/30" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Type Selector */}
          <FormField
            control={form.control}
            name="type"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[10px] font-black uppercase text-muted-foreground tracking-[0.2em]">
                  Loại bài học
                </FormLabel>
                <FormControl>
                  <LessonTypeSelector value={field.value} onChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* VIDEO: URL Video */}
          {currentType === LessonType.VIDEO && (
            <FormField
              control={form.control}
              name="videoUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                    URL Video *
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      placeholder="https://youtube.com/watch?v=..."
                      className="bg-input/30"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {/* TEXT: Content */}
          {currentType === LessonType.TEXT && (
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                    Nội dung bài học *
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      placeholder="Nhập nội dung bài học (có thể dùng Markdown)"
                      className="min-h-[120px] bg-input/30 border-input rounded-2xl resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {/* QUIZ / ASSIGNMENT */}
          {(currentType === LessonType.QUIZ || currentType === LessonType.ASSIGNMENT) && (
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">
                {currentType === LessonType.QUIZ ? "Chọn bài kiểm tra *" : "Chọn bài tập *"}
              </Label>
              <Select>
                <SelectTrigger className="h-11 bg-input/30 border-input rounded-2xl">
                  <SelectValue placeholder="Chọn từ thư viện" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Bài kiểm tra số 1</SelectItem>
                  <SelectItem value="2">Bài tập cuối khóa</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Duration */}
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                  Thời lượng *
                </FormLabel>
                <FormControl>
                  <Input {...field} placeholder="VD: 45 min, 1 hour" className="bg-input/30" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Footer Actions */}
          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center">
              <Checkbox id="is-completed" className="h-4 w-4 text-primary rounded border-primary" />
              <label htmlFor="is-completed" className="ml-2 block text-sm text-primary font-medium">
                Đánh dấu hoàn thành
              </label>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full h-8 px-3 bg-muted/50 hover:bg-muted hover:text-foreground"
            >
              <Eye className="w-4 h-4" /> Xem preview
            </Button>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-muted/50">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="h-9 rounded-full bg-muted/50 hover:bg-muted hover:text-foreground"
            >
              Hủy
            </Button>
            {/* Dùng onClick thay vì type="submit" */}
            <Button
              type="button"
              onClick={handleSaveClick}
              disabled={isSubmitting}
              className="h-9 rounded-full px-4 bg-primary text-primary-foreground hover:bg-primary/80 font-medium shadow-sm"
            >
              Tạo bài học
            </Button>
          </div>
        </div>
      </Form>
    </div>
  )
}
