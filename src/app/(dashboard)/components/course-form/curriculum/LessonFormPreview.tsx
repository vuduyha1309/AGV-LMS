"use client"

import { LessonPreview } from "@/app/(dashboard)/components/course-form/curriculum/LessonPreview"
import { Button } from "@/app/components/ui/button"
import { PreviewLesson } from "@/app/hooks/lesson/useLessonForm"
import { LESSON_FORM_LABELS } from "@/lib/constants"
import { Eye, EyeOff } from "lucide-react"

interface LessonFormPreviewProps {
  showPreview: boolean
  togglePreview: () => void
  previewLesson: PreviewLesson
}

export function LessonFormPreview({
  showPreview,
  togglePreview,
  previewLesson,
}: LessonFormPreviewProps) {
  return (
    <>
      {/* Preview Toggle */}
      <div className="flex justify-end pt-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={togglePreview}
          className="rounded-full h-8 px-3 bg-muted/50 hover:bg-muted hover:text-foreground"
        >
          {showPreview ? (
            <>
              <EyeOff className="w-4 h-4" /> {LESSON_FORM_LABELS.PREVIEW.HIDE}
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" /> {LESSON_FORM_LABELS.PREVIEW.SHOW}
            </>
          )}
        </Button>
      </div>

      {/* Preview Section */}
      {showPreview && (
        <div className="space-y-3 pt-4 border-t border-muted/50">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wide">
            {LESSON_FORM_LABELS.PREVIEW.TITLE}
          </h3>
          <LessonPreview lesson={previewLesson} />
        </div>
      )}
    </>
  )
}
