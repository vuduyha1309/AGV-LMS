import { AtomicModuleContent } from "@/app/(dashboard)/components/course-form/curriculum/AtomicModuleContent"
import { AtomicModuleHeader } from "@/app/(dashboard)/components/course-form/curriculum/AtomicModuleHeader"
import { useAtomicModuleItem } from "@/lib/hooks"
import { ModuleWithLessons } from "@/lib/types/course.types"

interface AtomicModuleItemProps {
  module: ModuleWithLessons
  isFirst?: boolean
  isLast?: boolean
}

export function AtomicModuleItem({
  module,
  isFirst = false,
  isLast = false,
}: AtomicModuleItemProps) {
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
      <AtomicModuleHeader
        moduleTitle={module.title}
        moduleIndex={moduleIndex}
        isFirst={isFirst}
        isLast={isLast}
        isUpdating={isUpdating}
        isDeleting={isDeleting}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
        onTitleBlur={handleTitleBlur}
        onDelete={handleDeleteModule}
      />
      <AtomicModuleContent
        module={module}
        isFormOpen={isFormOpen}
        formMode={formMode}
        currentLessonType={currentLessonType}
        lessonFormDefaultValues={lessonFormDefaultValues}
        handleFormCancel={handleFormCancel}
        handleFormSave={handleFormSave}
        handleEditLesson={handleEditLesson}
        handleSelectLessonType={handleSelectLessonType}
      />
    </div>
  )
}
