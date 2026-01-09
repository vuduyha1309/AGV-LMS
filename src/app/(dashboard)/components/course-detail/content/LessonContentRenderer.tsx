"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { Button } from "@/app/components/ui/button"
import {
  LESSON_TYPE_CONTENT_LABELS,
  LESSON_TYPE_ICONS,
  LESSON_VIEWER_LABELS,
  STUDENT_ROUTES,
} from "@/lib/constants"
import { LessonType } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useState } from "react"

interface LessonContentRendererProps {
  lesson: LessonDetail | null
}

export function LessonContentRenderer({ lesson }: LessonContentRendererProps) {
  if (!lesson) {
    return (
      <div className="aspect-video w-full bg-muted rounded-2xl flex items-center justify-center text-muted-foreground">
        <p className="font-medium">Chọn một bài học để bắt đầu</p>
      </div>
    )
  }

  return <LessonContent lesson={lesson} />
}

interface ContentProps {
  lesson: LessonDetail
}

function LessonContent({ lesson }: ContentProps) {
  const [isHovered, setIsHovered] = useState(false)
  const router = useRouter()
  const { courseId } = useCourseDetailContext()

  const handleContinue = () => {
    router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, lesson.id) as Route)
  }

  // Get icon and label based on lesson type
  const Icon =
    LESSON_TYPE_ICONS[lesson.type as keyof typeof LESSON_TYPE_ICONS] || LESSON_TYPE_ICONS.VIDEO
  const label =
    LESSON_TYPE_CONTENT_LABELS[lesson.type as keyof typeof LESSON_TYPE_CONTENT_LABELS] ||
    LESSON_TYPE_CONTENT_LABELS.VIDEO
  const iconColor = lesson.type === LessonType.QUIZ ? "text-accent" : "text-primary"

  return (
    <div
      className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleContinue}
    >
      <div className="text-center">
        {isHovered ? (
          <Button
            variant="default"
            className="rounded-full px-8 py-6 text-base font-bold shadow-lg shadow-primary/30"
          >
            {LESSON_VIEWER_LABELS.ACTIONS.CONTINUE_LEARNING}
          </Button>
        ) : (
          <>
            <Icon className={`h-20 w-20 mx-auto mb-4 ${iconColor} animate-pulse`} />
            <p className="font-bold text-lg">{label}</p>
          </>
        )}
      </div>
    </div>
  )
}
