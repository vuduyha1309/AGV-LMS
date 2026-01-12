import { QuizAssignmentLessonContent } from "@/app/(dashboard)/components/lesson-viewer/QuizAssignmentLessonContent"
import { TextLessonContent } from "@/app/(dashboard)/components/lesson-viewer/TextLessonContent"
import { VideoLessonContent } from "@/app/(dashboard)/components/lesson-viewer/VideoLessonContent"
import { isQuizOrAssignment } from "@/lib/helpers/lesson-type.helpers"
import { LessonDetail } from "@/lib/types/course"
import { LessonType } from "@prisma/client"

export function LessonContent({
  lesson,
  lessonIndex,
  totalLessons,
  onComplete,
  isCompleting,
  onViewDiscussion,
  onStartAssignment,
}: {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onComplete: () => void
  isCompleting: boolean
  onViewDiscussion: () => void
  onStartAssignment: () => void
}) {
  // Quiz/Assignment lessons
  if (isQuizOrAssignment(lesson.type)) {
    return (
      <QuizAssignmentLessonContent
        lesson={lesson}
        lessonIndex={lessonIndex}
        totalLessons={totalLessons}
        onStartAssignment={onStartAssignment}
        onViewDiscussion={onViewDiscussion}
      />
    )
  }

  // VIDEO and TEXT lessons
  switch (lesson.type) {
    case LessonType.VIDEO:
      return (
        <VideoLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
    case LessonType.TEXT:
      return (
        <TextLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
    default:
      return (
        <VideoLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
          onViewDiscussion={onViewDiscussion}
        />
      )
  }
}
