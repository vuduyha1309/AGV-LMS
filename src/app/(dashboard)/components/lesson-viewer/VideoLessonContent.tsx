import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LessonViewer } from "@/app/(dashboard)/components/lesson-viewer/LessonViewer"
import { LESSON_TYPE_ICONS } from "@/lib/constants"
import { getEmbedUrl } from "@/lib/helpers/video-embed"
import { useLessonContent } from "@/lib/hooks/lesson/useLessonContent"
import { LessonDetail } from "@/lib/types/course.types"

interface VideoLessonContentProps {
  lesson: LessonDetail
}

export function VideoLessonContent({ lesson }: VideoLessonContentProps) {
  const { currentIndex, totalLessons, handleComplete, isCompleting, onViewDiscussion } =
    useLessonViewerContext()

  const { lessonTypeInfo, durationText, isStudent, isCompleted, lessonIndexLabel } =
    useLessonContent({
      lesson,
      currentIndex,
      totalLessons,
    })

  const embedInfo = lesson.videoUrl ? getEmbedUrl(lesson.videoUrl) : null

  return (
    <div className="w-full sm:p-4 space-y-12">
      {/* Video Player Area */}
      <LessonViewer.Display>
        {embedInfo ? (
          embedInfo.type === "iframe" ? (
            <iframe
              src={embedInfo.src}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={lesson.title}
            />
          ) : (
            <video src={embedInfo.src} controls className="w-full h-full object-cover">
              Không hỗ trợ trình duyệt của bạn.
            </video>
          )
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-foreground to-foreground/90">
            <div className="h-24 w-24 rounded-full bg-background/10 backdrop-blur-3xl flex items-center justify-center border border-background/20 animate-pulse">
              <LESSON_TYPE_ICONS.VIDEO className="h-10 w-10 text-background/50" />
            </div>
            <p className="mt-8 text-background/40 text-[10px] font-black uppercase tracking-[0.3em]">
              Lesson video
            </p>
          </div>
        )}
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
