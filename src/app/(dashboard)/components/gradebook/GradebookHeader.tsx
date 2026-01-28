"use client"

import { useGradebookContext } from "@/app/(dashboard)/components/gradebook/context/gradebook.context"
import { Button } from "@/components/ui/button"
import { GRADEBOOK_LABELS } from "@/lib/constants"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export function GradebookHeader() {
  const router = useRouter()
  const { course } = useGradebookContext()
  const courseName = course?.title ?? "Khóa học"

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
    </div>
  )
}
