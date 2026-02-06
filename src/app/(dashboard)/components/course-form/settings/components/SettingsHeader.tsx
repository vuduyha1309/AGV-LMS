"use client"

import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SETTINGS_LABELS } from "@/lib/constants/settings.constants"

export function SettingsHeader() {
  return (
    <CardHeader className="gap-2 bg-muted/30 border-b p-0 px-4 md:px-6 py-2 backdrop-blur-md">
      <CardTitle className="font-bold text-xl md:text-2xl tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
        {SETTINGS_LABELS.CARD.TITLE}
      </CardTitle>
      <CardDescription className="text-sm md:text-base font-medium text-muted-foreground/80">
        {SETTINGS_LABELS.CARD.DESCRIPTION}
      </CardDescription>
    </CardHeader>
  )
}
