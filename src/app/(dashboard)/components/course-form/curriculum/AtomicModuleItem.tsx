"use client"

import { AtomicLessonItem } from "@/app/(dashboard)/components/course-form/curriculum/AtomicLessonItem"
import { AddLessonButton } from "@/app/(dashboard)/components/course-form/curriculum/LessonAddButton"
import { LessonForm } from "@/app/(dashboard)/components/course-form/curriculum/LessonForm"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ARRAY_LENGTH, CURRICULUM_LABELS } from "@/lib/constants"
import { ModuleWithLessons, useAtomicModuleItem } from "@/lib/hooks"
import { ArrowDown, ArrowUp, Loader2, Trash2 } from "lucide-react"

interface AtomicModuleItemProps {
  module: ModuleWithLessons
  isFirst?: boolean
  isLast?: boolean
}

export function AtomicModuleItem({ module, isFirst, isLast }: AtomicModuleItemProps) {
  const {
    isAddingLesson,
    isDeleting,
    isUpdating,
    moduleIndex,
    editingLesson,
    handleTitleBlur,
    handleDeleteModule,
    handleMoveUp,
    handleMoveDown,
    handleSelectLessonType,
    handleEditLesson,
    // Computed for LessonForm
    formMode,
    lessonFormDefaultValues,
    currentLessonType,
    handleFormCancel,
    handleFormSave,
  } = useAtomicModuleItem({ module })

  const isFormOpen = isAddingLesson || !!editingLesson

  return (
    <div className="group flex flex-col bg-card border border-border rounded-3xl shadow-sm overflow-hidden transition-all hover:border-primary/40 hover:shadow-md">
      {/* --- Module Header --- */}
      <div className="bg-card px-4 py-4 md:px-8 md:py-6 flex items-start md:items-center justify-between border-b border-border/60 gap-4">
        <div className="flex items-start md:items-center gap-3 md:gap-6 flex-1">
          {/* Move Controls */}
          <div className="sm:flex flex-row gap-1 text-muted-foreground/20 group-hover:text-muted-foreground/50 transition-colors">
            <div>
              <button
                type="button"
                className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
                onClick={handleMoveUp}
                disabled={isFirst}
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
            <div>
              <button
                type="button"
                className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
                onClick={handleMoveDown}
                disabled={isLast}
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">
              {CURRICULUM_LABELS.MODULE_PREFIX} {String(moduleIndex).padStart(2, "0")}
              {isUpdating && <Loader2 className="w-3 h-3 inline ml-2 animate-spin" />}
            </span>
            <Input
              defaultValue={module.title}
              onBlur={handleTitleBlur}
              className="text-base md:text-lg font-bold border-none px-0 h-auto focus-visible:ring-0 shadow-none hover:bg-muted/30 rounded-lg transition-colors w-full"
            />
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          type="button"
          onClick={handleDeleteModule}
          disabled={isDeleting}
          className="h-9 w-9 rounded-xl text-destructive/50 hover:text-destructive hover:bg-destructive/10 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
        >
          {isDeleting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Trash2 className="w-5 h-5" />
          )}
        </Button>
      </div>

      {/* --- Module Content --- */}
      <div className="p-0 bg-background/50">
        {isFormOpen ? (
          <div className="p-4 md:p-6 bg-muted/5">
            <LessonForm
              courseId={module.courseId}
              mode={formMode}
              defaultType={currentLessonType}
              defaultValues={lessonFormDefaultValues}
              onCancel={handleFormCancel}
              onSave={handleFormSave}
            />
          </div>
        ) : (
          <div className="flex flex-col">
            {/* Lesson List */}
            {module.lessons.length > ARRAY_LENGTH.EMPTY ? (
              <div className="divide-y divide-border/40">
                {module.lessons.map((lesson, index) => (
                  <AtomicLessonItem
                    key={lesson.id}
                    lesson={lesson}
                    moduleId={module.id}
                    isFirst={index === 0}
                    isLast={index === module.lessons.length - 1}
                    onEdit={handleEditLesson}
                  />
                ))}
              </div>
            ) : (
              <div className="py-8 md:py-12 text-center px-4">
                <span className="text-sm font-medium text-muted-foreground/50 italic">
                  {CURRICULUM_LABELS.EMPTY_LESSONS}
                </span>
              </div>
            )}

            {/* Footer */}
            <div className="px-4 py-4 md:px-8 md:pb-6 md:pt-4 border-t border-border/30 bg-background/30">
              <AddLessonButton onSelectType={handleSelectLessonType} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
