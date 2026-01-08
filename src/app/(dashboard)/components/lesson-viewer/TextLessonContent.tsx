"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { MessageSquare } from "lucide-react"

interface TextLessonContentProps {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onComplete: () => void
  isCompleting: boolean
}

export function TextLessonContent({
  lesson,
  lessonIndex,
  totalLessons,
  onComplete,
  isCompleting,
}: TextLessonContentProps) {
  const { viewDiscussionOut } = useCourseDetailContext()
  const isCompleted = lesson.userProgress?.[0]?.isCompleted

  return (
    <div className="w-full p-4 sm:p-12 space-y-10">
      {/* Text Content Area */}
      <div className="w-full aspect-video bg-foreground rounded-3xl shadow-2xl overflow-hidden relative border-4 border-card">
        <div className="absolute inset-0 bg-card p-12 overflow-y-auto no-scrollbar">
          <div className="prose prose-slate max-w-none">
            <Badge variant="default" className="mb-4">
              TEXT
            </Badge>
            <h1 className="text-4xl font-black text-foreground mb-8">{lesson.title}</h1>
            {lesson.description && (
              <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                {lesson.description}
              </p>
            )}
            <div className="h-px bg-border my-10" />
            <div className="space-y-6 text-foreground/80 leading-relaxed">
              {lesson.content ? (
                <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
              ) : (
                <p>Nội dung bài học sẽ được hiển thị tại đây.</p>
              )}
            </div>
          </div>
        </div>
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
