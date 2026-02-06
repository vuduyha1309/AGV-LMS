"use client"

import { useBasicInfoContext } from "@/app/(dashboard)/components/course-form/basic-info/BasicInfoRoot"
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FORM_MODE } from "@/lib/constants"
import { BASIC_INFO_LABELS } from "@/lib/constants/basic-info.constants"

export function BasicInfoHeader() {
  const { mode } = useBasicInfoContext()
  const isEditMode = mode === FORM_MODE.EDIT

  return (
    <CardHeader className="gap-1.5 bg-muted/30 border-b p-0 px-4 md:px-6 py-2 backdrop-blur-md">
      <CardTitle className="font-bold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
        {BASIC_INFO_LABELS.CARD.TITLE}
      </CardTitle>
      <CardDescription className="text-sm md:text-base font-medium text-muted-foreground/80">
        {isEditMode
          ? BASIC_INFO_LABELS.CARD.DESCRIPTION_EDIT
          : BASIC_INFO_LABELS.CARD.DESCRIPTION_CREATE}
      </CardDescription>
    </CardHeader>
  )
}
