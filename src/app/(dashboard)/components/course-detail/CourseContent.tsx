"use client"

import { CourseLessonInfo } from "@/app/(dashboard)/components/course-detail/CourseLessonInfo"
import { LessonContentRenderer } from "@/app/(dashboard)/components/course-detail/LessonContentRenderer"
import { Card } from "@/app/components/ui/card"
import { Lesson } from "@prisma/client"

interface CourseContentProps {
  selectedLesson: Lesson | null
  description?: string
}

export function CourseContent({ selectedLesson, description }: CourseContentProps) {
  const showLessonInfo = selectedLesson?.type

  return (
    <Card className="flex flex-col border shadow-sm bg-transparent gap-6 p-0">
      <LessonContentRenderer lesson={selectedLesson} />
      {showLessonInfo && <CourseLessonInfo lesson={selectedLesson} description={description} />}
    </Card>
  )
}
