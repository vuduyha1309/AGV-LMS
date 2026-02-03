import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LessonViewer } from "@/app/(dashboard)/components/lesson-viewer/LessonViewer"
import { MarkdownRenderer } from "@/components/shared/markdown/MarkdownRenderer"
import { Badge } from "@/components/ui/badge"
import { useLessonContent } from "@/lib/hooks/lesson/useLessonContent"
import { LessonDetail } from "@/lib/types/course.types"

interface TextLessonContentProps {
  lesson: LessonDetail
}

export function TextLessonContent({ lesson }: TextLessonContentProps) {
  const { currentIndex, totalLessons, handleComplete, isCompleting, onViewDiscussion } =
    useLessonViewerContext()

  const { lessonTypeInfo, durationText, isStudent, isCompleted, lessonIndexLabel } =
    useLessonContent({
      lesson,
      currentIndex,
      totalLessons,
    })

  return (
    <div className="w-full sm:p-4 space-y-12">
      {/* Text Content Area */}
      <LessonViewer.Display>
        <div className="absolute inset-0 bg-card p-6 sm:p-12 overflow-y-auto no-scrollbar selection:bg-primary/20">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            <Badge
              variant="default"
              className="mb-8 bg-primary/10 text-primary border-primary/20 font-black tracking-widest rounded-full"
            >
              TEXT
            </Badge>
            <h1 className="text-4xl font-black text-foreground mb-10 tracking-tight leading-tight">
              {lesson.title}
            </h1>
            {lesson.description && (
              <p className="text-xl text-muted-foreground leading-relaxed font-medium mb-12 border-l-4 border-primary/30 pl-6 italic">
                {lesson.description}
              </p>
            )}
            <div className="h-px bg-gradient-to-r from-border/0 via-border to-border/0 my-12" />
            <div className="space-y-8 text-foreground/90 leading-relaxed text-lg">
              {lesson.content ? (
                <MarkdownRenderer content={lesson.content} />
              ) : (
                <p className="text-muted-foreground italic">
                  Nội dung bài học đang được cập nhật...
                </p>
              )}
            </div>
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
          isAssignment={false}
          isCompleted={isCompleted}
          isCompleting={isCompleting}
          onComplete={handleComplete}
          onViewDiscussion={onViewDiscussion}
        />
      </div>
    </div>
  )
}
