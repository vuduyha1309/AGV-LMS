"use client"

import { CourseLessonInfo } from "@/app/(dashboard)/components/course-detail/content/CourseLessonInfo"
import { LessonContentRenderer } from "@/app/(dashboard)/components/course-detail/content/LessonContentRenderer"
import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { Card } from "@/app/components/ui/card"

interface CourseContentProps {
  description?: string
}

export function CourseContent({ description }: CourseContentProps) {
  const { selectedLesson } = useCourseDetailContext()
  const showLessonInfo = selectedLesson?.type

  return (
    <Card className="flex flex-col border shadow-sm bg-transparent gap-6 p-0">
      <LessonContentRenderer lesson={selectedLesson} />
      {showLessonInfo && <CourseLessonInfo lesson={selectedLesson} description={description} />}
    </Card>
  )
}
