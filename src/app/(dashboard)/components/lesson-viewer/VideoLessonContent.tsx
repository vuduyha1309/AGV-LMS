"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { Button } from "@/app/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { getEmbedUrl } from "@/lib/helpers/video-embed"
import { MessageSquare } from "lucide-react"

interface VideoLessonContentProps {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onComplete: () => void
  isCompleting: boolean
}

export function VideoLessonContent({
  lesson,
  lessonIndex,
  totalLessons,
  onComplete,
  isCompleting,
}: VideoLessonContentProps) {
  const { viewDiscussionOut } = useCourseDetailContext()
  const isCompleted = lesson.userProgress?.[0]?.isCompleted

  const embedInfo = lesson.videoUrl ? getEmbedUrl(lesson.videoUrl) : null

  return (
    <div className="w-full p-4 sm:p-12 space-y-10">
      {/* Video Player Area */}
      <div className="w-full aspect-video bg-foreground rounded-3xl shadow-2xl overflow-hidden relative border-4 border-card">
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
            <div className="h-24 w-24 rounded-full bg-background/10 backdrop-blur-xl flex items-center justify-center border border-background/20">
              <LESSON_TYPE_ICONS.VIDEO className="h-12 w-12 text-background" />
            </div>
            <p className="mt-6 text-background/30 text-[10px] font-black uppercase tracking-widest">
              Chưa có video
            </p>
          </div>
        )}
      </div>

      {/* Lesson Info */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-20 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-primary uppercase tracking-widest">
              {LESSON_VIEWER_LABELS.CONTENT.LESSON_PREFIX} {lessonIndex}{" "}
              {LESSON_VIEWER_LABELS.CONTENT.OF} {totalLessons}
            </span>
          </div>
          <h1 className="text-3xl font-black text-foreground tracking-tight">{lesson.title}</h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            variant="secondary"
            className="flex-1 sm:flex-none h-11 rounded-xl font-bold bg-card"
            onClick={viewDiscussionOut}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            {LESSON_VIEWER_LABELS.ACTIONS.DISCUSSION}
          </Button>
          <Button
            variant="default"
            className="flex-1 sm:flex-none h-11 rounded-xl font-black px-8 bg-primary shadow-xl shadow-primary/20"
            onClick={onComplete}
            disabled={isCompleting || isCompleted}
          >
            <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-4 w-4 mr-2" />
            {isCompleting ? "Đang xử lý..." : LESSON_VIEWER_LABELS.ACTIONS.COMPLETE_LESSON}
          </Button>
        </div>
      </div>
    </div>
  )
}
