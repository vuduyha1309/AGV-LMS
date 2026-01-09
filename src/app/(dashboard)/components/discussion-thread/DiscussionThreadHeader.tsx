"use client"

import { Button } from "@/app/components/ui/button"
import { DISCUSSION_THREAD_LABELS } from "@/lib/constants"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

export function DiscussionThreadHeader() {
  const router = useRouter()

  return (
    <div className="flex items-center gap-3">
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full hover:bg-ring/10 hover:text-foreground"
        onClick={() => router.back()}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>
      <div>
        <h2 className="text-2xl font-black tracking-tight">{DISCUSSION_THREAD_LABELS.TITLE}</h2>
        <p className="text-sm text-muted-foreground font-medium">
          {DISCUSSION_THREAD_LABELS.SUBTITLE}
        </p>
      </div>
    </div>
  )
}
