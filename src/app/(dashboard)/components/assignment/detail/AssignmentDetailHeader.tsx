"use client"

import { AssignmentCountdownTimer } from "@/app/(dashboard)/components/assignment/detail/AssignmentCountdownTimer"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { Button } from "@/components/ui/button"
import { FORM_HEADER_ICONS } from "@/lib/constants"
import { useRouter } from "next/navigation"

interface AssignmentDetailHeaderProps {
  canDoAssignment: boolean
  title?: string
  courseName?: string
  duration?: number
  submissionStartTime?: Date
  onTimeUp?: () => void
  onSubmit?: () => Promise<void>
  isSubmitting?: boolean
}

export function AssignmentDetailHeader({
  canDoAssignment,
  title,
  courseName,
  duration,
  submissionStartTime,
  onTimeUp,
  onSubmit,
  isSubmitting = false,
}: AssignmentDetailHeaderProps) {
  const router = useRouter()
  const ArrowIcon = FORM_HEADER_ICONS.ARROW_LEFT

  if (canDoAssignment) {
    return (
      <div className="sticky top-0 bg-background border-b border-border z-40 px-6 py-4">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-start justify-between gap-6 mb-4">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full h-9 w-9 flex-shrink-0"
                onClick={() => router.back()}
              >
                <ArrowIcon className="h-5 w-5" />
              </Button>
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight truncate">
                  {title || "Chi tiết bài tập"}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  Bạn có <strong>{duration} phút</strong> để hoàn thành bài tập. Bài sẽ tự động nộp
                  khi hết giờ.
                </p>
              </div>
            </div>

            {duration && (
              <div className="flex items-end gap-4 flex-shrink-0">
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground font-medium">
                    Thời gian còn lại
                  </span>
                  <AssignmentCountdownTimer
                    duration={duration}
                    startTime={submissionStartTime}
                    onTimeUp={onTimeUp}
                  />
                </div>
                {onSubmit && (
                  <button
                    onClick={onSubmit}
                    disabled={isSubmitting}
                    className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                  >
                    {isSubmitting ? "Đang nộp..." : "Nộp bài"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <FormHeaderBase
      title={title || "Chi tiết bài tập"}
      description={courseName}
      showBackButton={false}
      showBackButtonText={true}
      backButtonIcon={FORM_HEADER_ICONS.ARROW_LEFT}
      onBack={() => router.back()}
    />
  )
}
