"use client"

import { Button } from "@/components/ui/button"
import { STUDENT_COURSE_DETAIL_LABELS } from "@/lib/constants"
import { ChevronLeft, Maximize2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface StudentCourseDetailHeaderProps {
  title: string
  onFocusModeClick: () => void
}

export function StudentCourseDetailHeader({
  title,
  onFocusModeClick,
}: StudentCourseDetailHeaderProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="bg-transparent rounded-full"
          onClick={() => router.back()}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      </div>
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          className="rounded-full shadow-lg shadow-primary/20"
          onClick={onFocusModeClick}
        >
          <Maximize2 className="h-4 w-4 mr-2" />
          {STUDENT_COURSE_DETAIL_LABELS.FOCUS_MODE_BUTTON}
        </Button>
      </div>
    </div>
  )
}
