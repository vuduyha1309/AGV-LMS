"use client"

import { useCurriculumContext } from "@/app/(dashboard)/components/course-form/curriculum/context/curriculum.context"
import { AddLessonButton } from "@/app/(dashboard)/components/course-form/curriculum/LessonAddButton"
import { LessonForm } from "@/app/(dashboard)/components/course-form/curriculum/LessonForm"
import { LessonItem } from "@/app/(dashboard)/components/course-form/curriculum/LessonItem"
import { ModuleInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { Button } from "@/app/components/ui/button"
import { Input } from "@/app/components/ui/input"
import { useModuleItem } from "@/app/hooks"
import { ARRAY_LENGTH } from "@/lib/constants"
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react"

interface ModuleItemProps {
  module: ModuleInput
  isFirst?: boolean
  isLast?: boolean
}

// eslint-disable-next-line max-lines-per-function
export function ModuleItem({ module, isFirst, isLast }: ModuleItemProps) {
  const { moveModuleUp, moveModuleDown, deleteModule, deleteLesson, updateLesson } =
    useCurriculumContext()

  const {
    isAddingLesson,
    selectedLessonType,
    handleSelectLessonType,
    handleSaveLesson,
    handleCancelLesson,
    handleTitleBlur,
  } = useModuleItem(module)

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
                onClick={() => moveModuleUp(module.id)}
                disabled={isFirst}
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
            <div>
              <button
                type="button"
                className="hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed"
                onClick={() => moveModuleDown(module.id)}
                disabled={isLast}
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-0">
            <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">
              MODULE {String(module.index).padStart(2, "0")}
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
          onClick={() => deleteModule(module.id)}
          className="h-9 w-9 rounded-xl text-destructive/50 hover:text-destructive hover:bg-destructive/10 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
        >
          <Trash2 className="w-5 h-5" />
        </Button>
      </div>

      {/* --- Module Content --- */}
      <div className="p-0 bg-background/50">
        {isAddingLesson ? (
          <div className="p-4 md:p-6 bg-muted/5">
            <LessonForm
              defaultType={selectedLessonType}
              onCancel={handleCancelLesson}
              onSave={handleSaveLesson}
            />
          </div>
        ) : (
          <div className="flex flex-col">
            {/* Lesson List */}
            {module.lessons.length > ARRAY_LENGTH.HAS_ITEMS ? (
              <div className="divide-y divide-border/40">
                {module.lessons.map((lesson) => (
                  <LessonItem
                    key={lesson.id}
                    lesson={lesson}
                    onDelete={() => deleteLesson(module.id, lesson.id)}
                    onUpdate={(updates) => updateLesson(module.id, lesson.id, updates)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-8 md:py-12 text-center px-4">
                <span className="text-sm font-medium text-muted-foreground/50 italic">
                  Chưa có bài học nào trong mô-đun này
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
