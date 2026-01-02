import ModuleSection from "@/app/(dashboard)/components/course-detail/ModuleSection"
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
    <div className="bg-white rounded-lg sticky top-6 border border-gray-200">
      <h2 className="text-xl font-semibold p-6 flex items-center border-b border-gray-200">
        {title}
      </h2>
      <div className="p-6">
        {modules.map((module) => (
          <ModuleSection key={module.id} module={module} onLessonClick={onLessonClick} />
        ))}
      </div>
    </div>
  )
}
