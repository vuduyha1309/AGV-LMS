"use client"

import { AssignmentLessonContent } from "@/app/(dashboard)/components/lesson-viewer/AssignmentLessonContent"
import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { TextLessonContent } from "@/app/(dashboard)/components/lesson-viewer/TextLessonContent"
import { VideoLessonContent } from "@/app/(dashboard)/components/lesson-viewer/VideoLessonContent"
import { isAssignmentLesson } from "@/lib/helpers/lesson-type.helpers"
import { LessonType } from "@prisma/client"

export function LessonContent() {
  const {
    currentLesson,
    currentIndex,
    totalLessons,
    isCompleting,
    handleComplete,
    onViewDiscussion,
    onStartAssignment,
  } = useLessonViewerContext()

  if (!currentLesson) return null

  // Assignment lessons
  if (isAssignmentLesson(currentLesson.type)) {
    return (
      <AssignmentLessonContent
        lesson={currentLesson}
        lessonIndex={currentIndex + 1}
        totalLessons={totalLessons}
        onStartAssignment={onStartAssignment}
        onViewDiscussion={onViewDiscussion}
      />
    )
  }

  // VIDEO and TEXT lessons
  switch (currentLesson.type) {
    case LessonType.VIDEO:
      return (
        <VideoLessonContent
          lesson={currentLesson}
          lessonIndex={currentIndex + 1}
          totalLessons={totalLessons}
          onComplete={handleComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
    case LessonType.TEXT:
      return (
        <TextLessonContent
          lesson={currentLesson}
          lessonIndex={currentIndex + 1}
          totalLessons={totalLessons}
          onComplete={handleComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
    default:
      return (
        <VideoLessonContent
          lesson={currentLesson}
          lessonIndex={currentIndex + 1}
          totalLessons={totalLessons}
          onComplete={handleComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
  }
}
