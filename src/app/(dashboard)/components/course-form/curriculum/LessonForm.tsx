"use client"

import { LessonType } from "@prisma/client"

import { LessonFormActions } from "@/app/(dashboard)/components/course-form/curriculum/LessonFormActions"
import { LessonFormHeader } from "@/app/(dashboard)/components/course-form/curriculum/LessonFormHeader"
import { LessonTypeSelector } from "@/app/(dashboard)/components/course-form/curriculum/LessonTypeSelector"
import { VideoUploadSection } from "@/app/(dashboard)/components/course-form/curriculum/VideoUploadSection"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { MarkdownEditor } from "@/components/shared/markdown/MarkdownEditor"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ARRAY_LENGTH,
  CURRICULUM_LABELS,
  FORM_MODE,
  FormMode,
  LESSON_FORM_LABELS,
  VALIDATION_LIMITS,
} from "@/lib/constants"
import { useLessonForm } from "@/lib/hooks"

interface LessonFormProps {
  courseId: string
  mode?: FormMode
  defaultType?: LessonType
  defaultValues?: Partial<LessonInput>
  onCancel: () => void
  onSave: (data: Omit<LessonInput, "id">) => void
}

// eslint-disable-next-line max-lines-per-function
export function LessonForm({
  courseId,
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
    videoInputMode,
    setVideoInputMode,
  } = useLessonForm({ courseId, defaultType, defaultValues, onSave })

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
                  {LESSON_FORM_LABELS.FIELDS.TITLE_LABEL}
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder={LESSON_FORM_LABELS.FIELDS.TITLE_PLACEHOLDER}
                    className="bg-input/30"
                    minLength={VALIDATION_LIMITS.LESSON.TITLE_MIN}
                    maxLength={VALIDATION_LIMITS.LESSON.TITLE_MAX}
                  />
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
                  {LESSON_FORM_LABELS.FIELDS.TYPE_LABEL}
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
                    {LESSON_FORM_LABELS.FIELDS.VIDEO_LABEL}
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
                    {LESSON_FORM_LABELS.FIELDS.CONTENT_LABEL}
                  </FormLabel>
                  <FormControl>
                    <MarkdownEditor
                      value={field.value || ""}
                      onChange={field.onChange}
                      placeholder={LESSON_FORM_LABELS.MARKDOWN.PLACEHOLDER}
                      maxLength={VALIDATION_LIMITS.LESSON.CONTENT_MAX}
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
                    {LESSON_FORM_LABELS.FIELDS.ASSIGNMENT_LABEL}
                  </FormLabel>
                  <Select
                    key={field.value}
                    onValueChange={handleAssignmentSelect}
                    value={field.value}
                  >
                    <SelectTrigger className="h-11 bg-input/30 border-input rounded-2xl">
                      <SelectValue
                        placeholder={
                          isLoadingAssignments
                            ? CURRICULUM_LABELS.CREATING
                            : LESSON_FORM_LABELS.FIELDS.ASSIGNMENT_PLACEHOLDER
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {assignmentOptions.length === ARRAY_LENGTH.EMPTY ? (
                        <SelectItem value="empty" disabled>
                          {LESSON_FORM_LABELS.FIELDS.ASSIGNMENT_EMPTY}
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
                    {LESSON_FORM_LABELS.FIELDS.DURATION_LABEL} ({CURRICULUM_LABELS.DURATION_UNIT}){" "}
                    {!isAssignmentType && "*"}
                  </FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="number"
                      className="bg-input/30 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      disabled={isAssignmentType}
                      readOnly={isAssignmentType}
                      placeholder={CURRICULUM_LABELS.DURATION_UNIT}
                      min={VALIDATION_LIMITS.LESSON.DURATION_MIN}
                      max={VALIDATION_LIMITS.LESSON.DURATION_MAX}
                    />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )
            }}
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
