"use client"

import { Button } from "@/components/ui/button"
import { LESSON_TYPE_ICONS, LESSON_VIEWER_LABELS } from "@/lib/constants"
import { MessageSquare, PlayCircle } from "lucide-react"

interface LessonActionsProps {
  onViewDiscussion: () => void
  isStudent: boolean
  isAssignment: boolean
  isCompleted?: boolean
  isCompleting?: boolean
  onComplete?: () => void
  onStartAssignment?: () => void
}

export function LessonActions({
  onViewDiscussion,
  isStudent,
  isAssignment,
  isCompleted,
  isCompleting,
  onComplete,
  onStartAssignment,
}: LessonActionsProps) {
  return (
    <div className="flex items-center gap-3 w-full sm:w-auto">
      <Button
        variant="secondary"
        className="flex-1 sm:flex-none h-12 rounded-2xl font-bold bg-card border-border/50 hover:bg-muted transition-all duration-300"
        onClick={onViewDiscussion}
      >
        <MessageSquare className="h-4 w-4 mr-2 text-primary" />
        {LESSON_VIEWER_LABELS.ACTIONS.DISCUSSION}
      </Button>

      {isStudent ? (
        <>
          {isAssignment ? (
            <Button
              variant="default"
              className="flex-1 sm:flex-none h-12 rounded-2xl font-black px-8 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0"
              onClick={onStartAssignment}
            >
              <PlayCircle className="h-5 w-5 mr-2" />
              {LESSON_VIEWER_LABELS.ACTIONS.START_ASSIGNMENT}
            </Button>
          ) : (
            <Button
              variant="default"
              className="flex-1 sm:flex-none h-12 rounded-2xl font-black px-8 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0 disabled:opacity-50 disabled:grayscale disabled:hover:translate-y-0"
              onClick={onComplete}
              disabled={isCompleting || isCompleted}
            >
              <LESSON_TYPE_ICONS.CHECK_COMPLETE className="h-5 w-5 mr-2" />
              {isCompleting
                ? "Đang xử lý..."
                : isCompleted
                ? "Đã hoàn thành"
                : LESSON_VIEWER_LABELS.ACTIONS.COMPLETE_LESSON}
            </Button>
          )}
        </>
      ) : (
        <>
          {isAssignment && (
            <Button
              variant="default"
              className="flex-1 sm:flex-none h-12 rounded-2xl font-black px-8 bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-300 active:translate-y-0"
              onClick={onStartAssignment}
            >
              <PlayCircle className="h-5 w-5 mr-2" />
              {LESSON_VIEWER_LABELS.ACTIONS.VIEW_ASSIGNMENT_TEACHER}
            </Button>
          )}
        </>
      )}
    </div>
  )
}
