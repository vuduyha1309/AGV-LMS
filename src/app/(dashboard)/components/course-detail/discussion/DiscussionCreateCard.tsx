"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { Textarea } from "@/app/components/ui/textarea"
import { DISCUSSION_LABELS } from "@/lib/constants"
import { useState } from "react"

export function DiscussionCreateCard() {
  const { createTopic, isCreating } = useCourseDetailContext()
  const [content, setContent] = useState("")

  const handleSubmit = async () => {
    if (content.trim()) {
      await createTopic(content.trim())
      setContent("")
    }
  }

  return (
    <Card className="gap-6 overflow-hidden rounded-2xl py-6 text-sm flex flex-col border-primary/20 bg-primary/5">
      <CardHeader className="gap-2 rounded-t-xl px-6 pb-4">
        <CardTitle className="font-medium text-lg">{DISCUSSION_LABELS.HAVE_QUESTION}</CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          className="w-full p-4 border rounded-xl text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm bg-background"
          placeholder={DISCUSSION_LABELS.PLACEHOLDER}
          rows={3}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex justify-end">
          <Button
            onClick={handleSubmit}
            disabled={isCreating || !content.trim()}
            className="font-bold px-8"
          >
            {DISCUSSION_LABELS.CREATE_TOPIC}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
