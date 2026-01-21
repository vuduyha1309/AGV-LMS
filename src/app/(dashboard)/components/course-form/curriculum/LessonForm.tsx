"use client"

import { LessonType } from "@prisma/client"

import { LessonFormActions } from "@/app/(dashboard)/components/course-form/curriculum/LessonFormActions"
import { LessonFormHeader } from "@/app/(dashboard)/components/course-form/curriculum/LessonFormHeader"
import { LessonFormPreview } from "@/app/(dashboard)/components/course-form/curriculum/LessonFormPreview"
import { LessonTypeSelector } from "@/app/(dashboard)/components/course-form/curriculum/LessonTypeSelector"
import { VideoUploadSection } from "@/app/(dashboard)/components/course-form/curriculum/VideoUploadSection"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"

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
import { ARRAY_LENGTH, CURRICULUM_LABELS, FORM_MODE, FormMode } from "@/lib/constants"

interface LessonFormProps {
  mode?: FormMode
  defaultType?: LessonType
  defaultValues?: Partial<LessonInput>
  onCancel: () => void
  onSave: (data: Omit<LessonInput, "id">) => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonForm({
  mode = FORM_MODE.CREATE,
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
    showPreview,
    togglePreview,
    previewLesson,
    videoInputMode,
    setVideoInputMode,
  } = useLessonForm({ defaultType, defaultValues, onSave })

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <LessonFormHeader mode={mode} onCancel={onCancel} />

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

          {/* VIDEO: URL or Upload */}
          {currentType === LessonType.VIDEO && (
            <FormField
              control={form.control}
              name="videoUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                    Video *
                  </FormLabel>
                  <FormControl>
                    <VideoUploadSection
                      mode={videoInputMode}
                      onModeChange={setVideoInputMode}
                      videoUrl={field.value ?? ""}
                      onVideoUrlChange={field.onChange}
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

          {/* ASSIGNMENT */}
          {currentType === LessonType.ASSIGNMENT && (
            <FormField
              control={form.control}
              name="assignmentId"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="text-xs font-bold text-muted-foreground uppercase">
                    Chọn bài tập *
                  </FormLabel>
                  <Select
                    key={field.value}
                    onValueChange={handleAssignmentSelect}
                    value={field.value}
                  >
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
                </FormItem>
              )}
            />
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
                    <Input
                      {...field}
                      type="number"
                      className="bg-input/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      disabled={isAssignmentType}
                      readOnly={isAssignmentType}
                      placeholder={CURRICULUM_LABELS.DURATION_UNIT}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )
            }}
          />

          <LessonFormPreview
            showPreview={showPreview}
            togglePreview={togglePreview}
            previewLesson={previewLesson}
          />

          <LessonFormActions
            mode={mode}
            onCancel={onCancel}
            onSave={handleSaveClick}
            isSubmitting={isSubmitting}
          />
        </div>
      </Form>
    </div>
  )
}
