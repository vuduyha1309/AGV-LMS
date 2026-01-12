"use client"

import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_TYPE_OPTIONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { LessonDetail } from "@/lib/types/course"
import { LessonType } from "@prisma/client"
import { Clock, MessageSquare, PlayCircle } from "lucide-react"

interface QuizAssignmentLessonContentProps {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onStartAssignment: () => void
  onViewDiscussion: () => void
}

export function QuizAssignmentLessonContent({
  lesson,
  lessonIndex,
  totalLessons,
  onStartAssignment,
  onViewDiscussion,
}: QuizAssignmentLessonContentProps) {
  const isQuiz = lesson.type === LessonType.QUIZ
  const Icon = LESSON_TYPE_ICONS[lesson.type] || LESSON_TYPE_ICONS.ASSIGNMENT
  const lessonTypeInfo = LESSON_TYPE_OPTIONS[lesson.type]
  const durationText = lesson.duration
    ? `${lesson.duration} ${LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.MINUTES_SUFFIX}`
    : ""

  const readyText = isQuiz
    ? LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.QUIZ_READY_TEXT
    : LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.READY_TEXT

  return (
    <div className="w-full p-4 sm:p-12 space-y-10">
      {/* Quiz/Assignment Display Area */}
      <div className="w-full aspect-video bg-foreground rounded-3xl shadow-2xl overflow-hidden relative border-4 border-card flex flex-col items-center justify-center">
        <div className="text-center">
          <div className="h-24 w-24 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
            <Icon className="h-12 w-12 text-primary" />
          </div>
          <p className="text-background text-lg font-bold">{readyText}</p>
          {durationText && (
            <div className="flex items-center justify-center gap-2 mt-4 text-background/60">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-medium">
                {LESSON_VIEWER_LABELS.QUIZ_ASSIGNMENT.DURATION_LABEL}: {durationText}
              </span>
            </div>
          )}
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
          <Badge variant="secondary" className="mt-2">
            {lessonTypeInfo.label.toUpperCase()} • {durationText}
          </Badge>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button
            variant="secondary"
            className="flex-1 sm:flex-none h-11 rounded-xl font-bold bg-card"
            onClick={onViewDiscussion}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            {LESSON_VIEWER_LABELS.ACTIONS.DISCUSSION}
          </Button>
          <Button
            variant="default"
            className="flex-1 sm:flex-none h-11 rounded-xl font-black px-8 bg-primary shadow-xl shadow-primary/20"
            onClick={onStartAssignment}
          >
            <PlayCircle className="h-4 w-4 mr-2" />
            {LESSON_VIEWER_LABELS.ACTIONS.START_ASSIGNMENT}
          </Button>
        </div>
      </div>
    </div>
  )
}
