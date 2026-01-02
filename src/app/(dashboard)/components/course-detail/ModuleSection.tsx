import LessonItem from "@/app/(dashboard)/components/course-detail/LessonItem"
import type { Lesson, Module } from "@/lib/types/course"

interface ModuleSectionProps {
  module: Module
  onLessonClick?: (lesson: Lesson) => void
}

export default function ModuleSection({ module, onLessonClick }: ModuleSectionProps) {
  return (
    <div>
      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 px-4 py-3 border-b border-gray-200">
        Mô-đun {module.position}: {module.title}
      </h3>
      <div className="space-y-2">
        {module.lessons.map((lesson, index) => (
          <div
            key={lesson.id}
            className={index === module.lessons.length - 1 ? "border-b border-gray-200" : ""}
          >
            <LessonItem
              lesson={lesson}
              isActive={lesson.isActive}
              onClick={() => onLessonClick?.(lesson)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
