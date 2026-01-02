import { Play, FileText, Clock } from "lucide-react"
import { Lesson, LessonType } from "@/lib/types/course"

export default function LessonItem({
  lesson,
  isActive,
  onClick,
}: {
  lesson: Lesson
  isActive?: boolean
  onClick?: () => void
}) {
  const getIcon = (type: LessonType) => {
    switch (type) {
      case LessonType.VIDEO:
        return <Play size={18} className="text-blue-600" />
      case LessonType.QUIZ:
      case LessonType.ASSIGNMENT:
        return <FileText size={18} className="text-gray-400" />
      default:
        return <Clock size={18} className="text-gray-400" />
    }
  }

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg cursor-pointer transition ${
        isActive ? "bg-blue-50 border-l-4 border-blue-600" : "hover:bg-gray-50"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="pt-1">{getIcon(lesson.type)}</div>
        <div className="flex-1">
          <p className={`font-medium ${isActive ? "text-blue-600" : ""}`}>{lesson.title}</p>
          {lesson.duration && (
            <p className="text-xs text-gray-500 mt-1">⏱️ {lesson.duration} phút</p>
          )}
        </div>
      </div>
    </div>
  )
}
