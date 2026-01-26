"use client"

import { AtomicLessonItem } from "@/app/(dashboard)/components/course-form/curriculum/AtomicLessonItem"
import { AddLessonButton } from "@/app/(dashboard)/components/course-form/curriculum/LessonAddButton"
import { LessonForm } from "@/app/(dashboard)/components/course-form/curriculum/LessonForm"
import { LessonInput } from "@/app/(dashboard)/data/schema/create-course.schema"
import { ARRAY_LENGTH, CURRICULUM_LABELS, FormMode } from "@/lib/constants"
import { LessonFormData, ModuleWithLessons } from "@/lib/types/course.types"
import { Lesson, LessonType } from "@prisma/client"

interface AtomicModuleContentProps {
  module: ModuleWithLessons
  isFormOpen: boolean
  formMode: FormMode
  currentLessonType: LessonType
  lessonFormDefaultValues: Partial<LessonInput> | undefined
  handleFormCancel: () => void
  handleFormSave: (data: LessonFormData) => Promise<void>
  handleEditLesson: (lesson: Lesson) => void
  handleSelectLessonType: (type: LessonType) => void
}

export function AtomicModuleContent({
  module,
  isFormOpen,
  formMode,
  currentLessonType,
  lessonFormDefaultValues,
  handleFormCancel,
  handleFormSave,
  handleEditLesson,
  handleSelectLessonType,
}: AtomicModuleContentProps) {
  return (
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
  )
}
