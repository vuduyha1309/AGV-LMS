"use client"

import { Button } from "@/app/components/ui/button"
import { Card, CardContent } from "@/app/components/ui/card"
import { COURSE_DETAIL_LABELS } from "@/lib/constants"

interface CourseNeedHelpProps {
  onViewDiscussion?: () => void
}

export function CourseNeedHelp({ onViewDiscussion }: CourseNeedHelpProps) {
  return (
    <Card className="bg-foreground text-background border-none">
      <CardContent className="pt-6">
        <h4 className="font-bold mb-2">{COURSE_DETAIL_LABELS.NEED_HELP_TITLE}</h4>
        <p className="text-xs text-ring mb-4">{COURSE_DETAIL_LABELS.NEED_HELP_DESC}</p>
        <Button
          variant="outline"
          className="w-full bg-background/15 border-background/20 text-background hover:bg-background/30 hover:text-background"
          onClick={onViewDiscussion}
        >
          {COURSE_DETAIL_LABELS.VIEW_DISCUSSION}
        </Button>
      </CardContent>
    </Card>
  )
}
