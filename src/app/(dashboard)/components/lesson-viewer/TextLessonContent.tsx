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
  const { currentIndex, totalLessons } = useLessonViewerContext()

  const { lessonTypeInfo, durationText, lessonIndexLabel } = useLessonContent({
    lesson,
    currentIndex,
    totalLessons,
  })

  return (
    <div className="w-full sm:p-4 space-y-12">
      {/* Text Content Area */}
      <LessonViewer.Display>
        <div className="absolute inset-0 bg-card p-6 sm:p-8 overflow-y-auto no-scrollbar selection:bg-primary/20">
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {/* Lesson Info Header */}
            <div className="not-prose space-y-2">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] opacity-80">
                {lessonIndexLabel.toUpperCase()}
              </span>
              <h1 className="text-4xl font-black text-foreground tracking-tight leading-tight">
                {lesson.title}
              </h1>
              {(lessonTypeInfo.label || durationText) && (
                <Badge
                  variant="secondary"
                  className="mt-2 bg-secondary/50 backdrop-blur-md border-secondary-foreground/10 text-[10px] font-bold tracking-wider rounded-full px-3 py-1"
                >
                  {lessonTypeInfo.label?.toUpperCase()}{" "}
                  {lessonTypeInfo.label && durationText && "•"} {durationText}
                </Badge>
              )}
            </div>

            <div className="h-px bg-gradient-to-r from-border/0 via-border to-border/0 my-4" />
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
    </div>
  )
}
