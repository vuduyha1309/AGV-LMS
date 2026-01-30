"use client"

import { AssignmentLessonContent } from "@/app/(dashboard)/components/lesson-viewer/AssignmentLessonContent"
import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { TextLessonContent } from "@/app/(dashboard)/components/lesson-viewer/TextLessonContent"
import { VideoLessonContent } from "@/app/(dashboard)/components/lesson-viewer/VideoLessonContent"
import { isAssignmentLesson } from "@/lib/helpers/lesson-type.helpers"
import { LessonType } from "@prisma/client"

export function LessonContent() {
  const { currentLesson } = useLessonViewerContext()

  if (!currentLesson) return null

  // Assignment lessons
  if (isAssignmentLesson(currentLesson.type)) {
    return <AssignmentLessonContent lesson={currentLesson} />
  }

  // VIDEO and TEXT lessons
  switch (currentLesson.type) {
    case LessonType.VIDEO:
      return <VideoLessonContent lesson={currentLesson} />
    case LessonType.TEXT:
      return <TextLessonContent lesson={currentLesson} />
    default:
      return <VideoLessonContent lesson={currentLesson} />
  }
}
