"use client"

import { Button } from "@/app/components/ui/button"
import { FORM_MODE, FormMode, LESSON_FORM_LABELS } from "@/lib/constants"
import { ChevronLeft } from "lucide-react"

interface LessonFormHeaderProps {
  mode?: FormMode
  onCancel: () => void
}

export function LessonFormHeader({ mode = FORM_MODE.CREATE, onCancel }: LessonFormHeaderProps) {
  const isEditMode = mode === FORM_MODE.EDIT
  const title = isEditMode
    ? LESSON_FORM_LABELS.HEADER.EDIT_TITLE
    : LESSON_FORM_LABELS.HEADER.CREATE_TITLE
  const description = isEditMode
    ? LESSON_FORM_LABELS.HEADER.EDIT_DESCRIPTION
    : LESSON_FORM_LABELS.HEADER.CREATE_DESCRIPTION

  return (
    <div className="flex items-center gap-3">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onCancel}
        className="rounded-full size-9 hover:bg-muted text-muted-foreground"
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <div>
        <h2 className="text-2xl font-black tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground font-medium mt-1">{description}</p>
      </div>
    </div>
  )
}
