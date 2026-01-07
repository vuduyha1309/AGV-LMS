"use client"

import { COURSE_DETAIL_LABELS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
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
      return <VideoContent lesson={lesson} />
    case LessonType.TEXT:
      return <TextContent lesson={lesson} />
    case LessonType.QUIZ:
      return <QuizContent lesson={lesson} />
    case LessonType.ASSIGNMENT:
      return <AssignmentContent lesson={lesson} />
    default:
      return <VideoContent lesson={lesson} />
  }
}

// VIDEO Content
function VideoContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="aspect-video w-full bg-foreground rounded-2xl flex items-center justify-center text-background relative overflow-hidden shadow-2xl group cursor-pointer hover:shadow-3xl transition-shadow">
      <div className="text-center">
        <PlayCircle className="h-20 w-20 mx-auto mb-4 text-primary animate-pulse" />
        <p className="font-bold text-lg">{COURSE_DETAIL_LABELS.CLICK_TO_PLAY}</p>
        {lesson.videoUrl && (
          <p className="text-xs text-muted-foreground mt-2 max-w-md truncate px-4">
            {lesson.videoUrl}
          </p>
        )}
      </div>
    </div>
  )
}

// TEXT Content
function TextContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="w-full bg-card rounded-2xl border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-primary/5 px-6 py-4 border-b flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <FileText className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-xs text-primary font-semibold uppercase">
            {LESSON_TYPE_OPTIONS.TEXT.label}
          </p>
          <p className="font-bold text-foreground">{lesson.title}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {lesson.content ? (
          <div
            className="prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: lesson.content }}
          />
        ) : (
          <p className="text-muted-foreground italic">Nội dung bài học chưa được cập nhật...</p>
        )}
      </div>
    </div>
  )
}

// QUIZ Content
function QuizContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="w-full bg-card rounded-2xl border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-accent/5 px-6 py-4 border-b flex items-center gap-3">
        <div className="p-2 bg-accent/10 rounded-lg">
          <HelpCircle className="h-5 w-5 text-accent" />
        </div>
        <div>
          <p className="text-xs text-accent font-semibold uppercase">
            {LESSON_TYPE_OPTIONS.QUIZ.label}
          </p>
          <p className="font-bold text-foreground">{lesson.title}</p>
        </div>
      </div>

      {/* Content Placeholder */}
      <div className="p-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
          <HelpCircle className="h-8 w-8 text-accent" />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">Quiz: {lesson.title}</h3>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Kiểm tra kiến thức của bạn với bài quiz này. Hãy đảm bảo bạn đã xem hết nội dung trước khi
          bắt đầu.
        </p>
        <button className="px-6 py-3 bg-accent text-accent-foreground rounded-xl font-bold hover:bg-accent/90 transition-colors">
          Bắt đầu Quiz
        </button>
      </div>
    </div>
  )
}

// ASSIGNMENT Content
function AssignmentContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="w-full bg-card rounded-2xl border shadow-sm overflow-hidden">
      {/* Header */}
      <div className="bg-secondary px-6 py-4 border-b flex items-center gap-3">
        <div className="p-2 bg-primary/10 rounded-lg">
          <SquarePen className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-xs text-primary font-semibold uppercase">
            {LESSON_TYPE_OPTIONS.ASSIGNMENT.label}
          </p>
          <p className="font-bold text-foreground">{lesson.title}</p>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {lesson.content && (
          <div className="mb-6">
            <h4 className="font-bold text-foreground mb-2">Hướng dẫn:</h4>
            <div
              className="prose prose-slate max-w-none text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: lesson.content }}
            />
          </div>
        )}

        {/* Submit Area */}
        <div className="border-t pt-6">
          <div className="bg-muted rounded-xl p-6 text-center">
            <SquarePen className="h-10 w-10 text-primary mx-auto mb-3" />
            <h4 className="font-bold text-foreground mb-2">Nộp bài tập</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Đính kèm file hoặc viết câu trả lời của bạn
            </p>
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-colors">
              Nộp bài
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
