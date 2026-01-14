"use client"

import { CourseLessonInfo } from "@/app/(dashboard)/components/course-detail/content/CourseLessonInfo"
import { LessonContentRenderer } from "@/app/(dashboard)/components/course-detail/content/LessonContentRenderer"
import { Card } from "@/app/components/ui/card"
import { LessonDetail } from "@/lib/types/course.types"

interface CourseContentProps {
  selectedLesson: LessonDetail | null
  description?: string
  onLessonClick?: () => void
  onRefetch?: () => void
  onStartAssignment?: () => void
}

export function CourseContent({
  selectedLesson,
  description,
  onLessonClick,
  onRefetch,
  onStartAssignment,
}: CourseContentProps) {
  const showLessonInfo = selectedLesson?.type

  return (
    <Card className="flex flex-col border shadow-sm bg-transparent gap-6 p-0">
      <LessonContentRenderer lesson={selectedLesson} onLessonClick={onLessonClick} />
      {showLessonInfo && (
        <CourseLessonInfo
          lesson={selectedLesson}
          description={description}
          onRefetch={onRefetch}
          onStartAssignment={onStartAssignment}
        />
      )}
    </Card>
  )
}
