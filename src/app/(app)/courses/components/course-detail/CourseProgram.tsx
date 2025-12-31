import ModuleSection from "@/app/(app)/courses/components/course-detail/ModuleSection"
import type { Lesson, Module } from "@/lib/types/course"

interface CourseProgramProps {
  modules: Module[]
  title?: string
  onLessonClick?: (lesson: Lesson) => void
}

export default function CourseProgram({
  modules,
  title = "Chương trình học",
  onLessonClick,
}: CourseProgramProps) {
  return (
    <div className="bg-white rounded-lg p-6 sticky top-6">
      <h2 className="text-xl font-semibold mb-6">{title}</h2>
      <div className="space-y-8">
        {modules.map((module) => (
          <ModuleSection key={module.id} module={module} onLessonClick={onLessonClick} />
        ))}
      </div>
    </div>
  )
}
