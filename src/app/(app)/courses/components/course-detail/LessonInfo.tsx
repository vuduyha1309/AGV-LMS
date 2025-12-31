import type { Lesson } from "@/lib/types/course"

export default function LessonInfo({ lesson }: { lesson: Lesson }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 text-blue-600 text-sm font-semibold mb-2">
        <span className="uppercase">{lesson.type}</span>
        {lesson.duration && <span>• {lesson.duration} phút</span>}
      </div>
      <h1 className="text-3xl font-bold mb-3">{lesson.title}</h1>
      {lesson.description && <p className="text-gray-600 text-lg">{lesson.description}</p>}
    </div>
  )
}
