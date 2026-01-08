"use client"

import { COURSE_DETAIL_LABELS } from "@/lib/constants"
import { Lesson, LessonType } from "@prisma/client"
import { FileText, HelpCircle, PlayCircle, SquarePen } from "lucide-react"

interface LessonContentRendererProps {
  lesson: Lesson | null
}

export function LessonContentRenderer({ lesson }: LessonContentRendererProps) {
  if (!lesson) {
    return (
      <div className="aspect-video w-full bg-muted rounded-2xl flex items-center justify-center text-muted-foreground">
        <p className="font-medium">Chọn một bài học để bắt đầu</p>
      </div>
    )
  }

  switch (lesson.type) {
    case LessonType.VIDEO:
      return <VideoContent />
    case LessonType.TEXT:
      return <TextContent />
    case LessonType.QUIZ:
      return <QuizContent />
    case LessonType.ASSIGNMENT:
      return <AssignmentContent />
    default:
      return <VideoContent />
  }
}

// VIDEO Content
function VideoContent() {
  return (
    <div className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow">
      <div className="text-center">
        <PlayCircle className="h-20 w-20 mx-auto mb-4 text-primary animate-pulse" />
        <p className="font-bold text-lg">{COURSE_DETAIL_LABELS.CLICK_TO_PLAY}</p>
      </div>
    </div>
  )
}

// TEXT Content
function TextContent() {
  return (
    <div className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow">
      <div className="text-center">
        <FileText className="h-20 w-20 mx-auto mb-4 text-primary animate-pulse" />
        <p className="font-bold text-lg">{COURSE_DETAIL_LABELS.TEXT_READY}</p>
      </div>
    </div>
  )
}

// QUIZ Content
function QuizContent() {
  return (
    <div className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow">
      <div className="text-center">
        <HelpCircle className="h-20 w-20 mx-auto mb-4 text-accent animate-pulse" />
        <p className="font-bold text-lg">{COURSE_DETAIL_LABELS.QUIZ_READY}</p>
      </div>
    </div>
  )
}

// ASSIGNMENT Content
function AssignmentContent() {
  return (
    <div className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow">
      <div className="text-center">
        <SquarePen className="h-20 w-20 mx-auto mb-4 text-primary animate-pulse" />
        <p className="font-bold text-lg">{COURSE_DETAIL_LABELS.ASSIGNMENT_READY}</p>
      </div>
    </div>
  )
}
