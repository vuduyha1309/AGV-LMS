import { LessonViewer } from "@/app/(dashboard)/components/lesson-viewer/LessonViewer"
import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { useLessonContent } from "@/lib/hooks/lesson/useLessonContent"
import { LessonDetail } from "@/lib/types/course.types"
import { Clock } from "lucide-react"

interface AssignmentLessonContentProps {
  lesson: LessonDetail
}

export function AssignmentLessonContent({ lesson }: AssignmentLessonContentProps) {
  const { currentIndex, totalLessons, onStartAssignment, onViewDiscussion } =
    useLessonViewerContext()

  const { lessonTypeInfo, durationText, isStudent, lessonIndexLabel } = useLessonContent({
    lesson,
    currentIndex,
    totalLessons,
  })

  const Icon = LESSON_TYPE_ICONS[lesson.type] || LESSON_TYPE_ICONS.ASSIGNMENT

  return (
    <div className="w-full sm:p-4 space-y-12">
      {/* Assignment Display Area */}
      <LessonViewer.Display>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-foreground to-foreground/90 overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -ml-32 -mb-32 animate-pulse" />

          <div className="text-center relative z-10">
            <div className="h-28 w-28 rounded-[2rem] bg-background/10 backdrop-blur-2xl flex items-center justify-center mx-auto mb-8 border border-background/20 shadow-2xl transform hover:rotate-6 transition-transform duration-500">
              <Icon className="h-14 w-14 text-background/80" />
            </div>
            <p className="text-background text-2xl font-black tracking-tight mb-4">
              {LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.READY_TEXT}
            </p>
            {durationText && (
              <div className="flex items-center justify-center gap-3 py-2 px-6 rounded-full bg-background/5 backdrop-blur-md border border-background/10 text-background/60">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm font-bold tracking-wide">
                  {LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.DURATION_LABEL}: {durationText}
                </span>
              </div>
            )}
          </div>
        </div>
      </LessonViewer.Display>

      {/* Lesson Info & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <LessonViewer.Info
          indexLabel={lessonIndexLabel}
          title={lesson.title}
          typeLabel={lessonTypeInfo.label}
          durationText={durationText}
        />

        <LessonViewer.Actions
          isStudent={isStudent}
          isAssignment={true}
          onStartAssignment={onStartAssignment}
          onViewDiscussion={onViewDiscussion}
        />
      </div>
    </div>
  )
}
