import LessonItem from "@/app/(app)/courses/components/course-detail/LessonItem"
import type { Lesson, Module } from "@/lib/types/course"

interface ModuleSectionProps {
  module: Module
  onLessonClick?: (lesson: Lesson) => void
}

export default function ModuleSection({ module, onLessonClick }: ModuleSectionProps) {
  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">
        Mô-đun {module.position}: {module.title}
      </h3>
      <div className="space-y-2">
        {module.lessons.map((lesson) => (
          <LessonItem
            key={lesson.id}
            lesson={lesson}
            isActive={lesson.isActive}
            onClick={() => onLessonClick?.(lesson)}
          />
        ))}
      </div>
    </div>
  )
}
