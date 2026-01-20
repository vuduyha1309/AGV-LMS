"use client"

import { LessonType } from "@prisma/client"
import { ChevronLeft, Eye, EyeOff } from "lucide-react"

import { LessonPreview } from "@/app/(dashboard)/components/course-form/curriculum/LessonPreview"
import { LessonTypeSelector } from "@/app/(dashboard)/components/course-form/curriculum/LessonTypeSelector"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "@/app/components/ui/button"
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
import { useLessonForm } from "@/app/hooks"
import { ARRAY_LENGTH, CURRICULUM_LABELS, LESSON_FORM_LABELS } from "@/lib/constants"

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
  const {
    form,
    currentType,
    handleSaveClick,
    isSubmitting,
    assignmentOptions,
    handleAssignmentSelect,
    isLoadingAssignments,
    // Preview
    showPreview,
    togglePreview,
    previewLesson,
  } = useLessonForm({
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
          <h2 className="text-2xl font-black tracking-tight">{LESSON_FORM_LABELS.HEADER.TITLE}</h2>
          <p className="text-sm text-muted-foreground font-medium mt-1">
            {LESSON_FORM_LABELS.HEADER.DESCRIPTION}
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
          {currentType === LessonType.ASSIGNMENT && (
            <div className="space-y-2">
              <Label className="text-xs font-bold text-muted-foreground uppercase">
                Chọn bài tập *
              </Label>
              <Select onValueChange={handleAssignmentSelect}>
                <SelectTrigger className="h-11 bg-input/30 border-input rounded-2xl">
                  <SelectValue
                    placeholder={isLoadingAssignments ? "Đang tải..." : "Chọn từ thư viện"}
                  />
                </SelectTrigger>
                <SelectContent>
                  {assignmentOptions.length === ARRAY_LENGTH.EMPTY ? (
                    <SelectItem value="empty" disabled>
                      Không có bài tập nào
                    </SelectItem>
                  ) : (
                    assignmentOptions.map((assignment) => (
                      <SelectItem key={assignment.id} value={assignment.id}>
                        <div className="flex items-center gap-2">
                          <span>{assignment.title}</span>
                          {assignment.tags.length > ARRAY_LENGTH.HAS_ITEMS && (
                            <span className="text-xs text-muted-foreground">
                              [{assignment.tags[0]}]
                            </span>
                          )}
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Duration */}
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => {
              const isAssignmentType = currentType === LessonType.ASSIGNMENT
              return (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                    Thời lượng ({CURRICULUM_LABELS.DURATION_UNIT}) {!isAssignmentType && "*"}
                  </FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        {...field}
                        type="number"
                        className="bg-input/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        disabled={isAssignmentType}
                        readOnly={isAssignmentType}
                        placeholder={CURRICULUM_LABELS.DURATION_UNIT}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }}
          />

          {/* Preview Toggle */}
          <div className="flex justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={togglePreview}
              className="rounded-full h-8 px-3 bg-muted/50 hover:bg-muted hover:text-foreground"
            >
              {showPreview ? (
                <>
                  <EyeOff className="w-4 h-4" /> {LESSON_FORM_LABELS.PREVIEW.HIDE}
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" /> {LESSON_FORM_LABELS.PREVIEW.SHOW}
                </>
              )}
            </Button>
          </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="space-y-3 pt-4 border-t border-muted/50">
              <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wide">
                {LESSON_FORM_LABELS.PREVIEW.TITLE}
              </h3>
              <LessonPreview lesson={previewLesson} />
            </div>
          )}

          {/* Footer Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-muted/50">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="h-9 rounded-full bg-muted/50 hover:bg-muted hover:text-foreground"
            >
              {LESSON_FORM_LABELS.ACTIONS.CANCEL}
            </Button>
            <Button
              type="button"
              onClick={handleSaveClick}
              disabled={isSubmitting}
              className="h-9 rounded-full px-4 bg-primary text-primary-foreground hover:bg-primary/80 font-medium shadow-sm"
            >
              {LESSON_FORM_LABELS.ACTIONS.CREATE}
            </Button>
          </div>
        </div>
      </Form>
    </div>
  )
}
