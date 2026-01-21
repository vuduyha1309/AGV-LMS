"use client"

import { Button } from "@/app/components/ui/button"
import { FORM_MODE, FormMode, LESSON_FORM_LABELS } from "@/lib/constants"

interface LessonFormActionsProps {
  mode?: FormMode
  onCancel: () => void
  onSave: () => void
  isSubmitting: boolean
}

export function LessonFormActions({
  mode = FORM_MODE.CREATE,
  onCancel,
  onSave,
  isSubmitting,
}: LessonFormActionsProps) {
  const buttonText =
    mode === FORM_MODE.EDIT ? LESSON_FORM_LABELS.ACTIONS.SAVE : LESSON_FORM_LABELS.ACTIONS.CREATE

  return (
    <div className="flex justify-end gap-3 pt-4 border-t border-muted/50">
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        className="h-9 rounded-full bg-muted/50 hover:bg-muted hover:text-foreground"
      >
        {LESSON_FORM_LABELS.ACTIONS.CANCEL}
      </Button>
      <Button
        type="button"
        onClick={onSave}
        disabled={isSubmitting}
        className="h-9 rounded-full px-4 bg-primary text-primary-foreground hover:bg-primary/80 font-medium shadow-sm"
      >
        {buttonText}
      </Button>
    </div>
  )
}
