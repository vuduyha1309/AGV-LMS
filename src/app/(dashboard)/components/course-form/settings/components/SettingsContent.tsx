"use client"

import { useSettingsContext } from "@/app/(dashboard)/components/course-form/settings/components/SettingsRoot"
import { LogisticsSection } from "@/app/(dashboard)/components/course-form/settings/sections/LogisticsSection"
import { ThumbnailSection } from "@/app/(dashboard)/components/course-form/settings/sections/ThumbnailSection"
import { CardContent } from "@/components/ui/card"

export function SettingsContent() {
  const { form } = useSettingsContext()

  return (
    <CardContent className="p-6 md:p-8 space-y-12">
      <div className="grid gap-12">
        <LogisticsSection control={form.control} />
        <div className="border-t border-border/50 pt-12">
          <ThumbnailSection control={form.control} />
        </div>
      </div>
    </CardContent>
  )
}
