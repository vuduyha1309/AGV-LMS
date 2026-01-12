"use client"

import { Button } from "@/app/components/ui/button"
import { GRADEBOOK_ICONS, GRADEBOOK_LABELS } from "@/lib/constants"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface GradebookHeaderProps {
  courseName: string
  onExport?: () => void
  onFilter?: () => void
}

export function GradebookHeader({ courseName, onExport, onFilter }: GradebookHeaderProps) {
  const router = useRouter()

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          className="bg-transparent rounded-full"
          size="icon"
          onClick={() => router.back()}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{GRADEBOOK_LABELS.PAGE_TITLE}</h2>
          <p className="text-sm text-muted-foreground">
            {GRADEBOOK_LABELS.PAGE_SUBTITLE(courseName)}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onExport}>
          <GRADEBOOK_ICONS.EXPORT className="h-4 w-4 mr-2" />
          {GRADEBOOK_LABELS.EXPORT_BTN}
        </Button>
        <Button size="sm" onClick={onFilter}>
          <GRADEBOOK_ICONS.FILTER className="h-4 w-4 mr-2" />
          {GRADEBOOK_LABELS.FILTER_BTN}
        </Button>
      </div>
    </div>
  )
}
