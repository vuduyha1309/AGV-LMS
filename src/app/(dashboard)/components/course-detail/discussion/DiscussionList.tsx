"use client"

import { DiscussionItem } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionItem"
import { useDiscussionList } from "@/app/hooks/discussion"
import { DISCUSSION_LABELS } from "@/lib/constants"
import { MessageCircle } from "lucide-react"

export function DiscussionList() {
  const { discussions, isEmpty } = useDiscussionList()

  if (isEmpty) {
    return (
      <div className="discussion-empty-state">
        <MessageCircle className="discussion-empty-icon" />
        <h3 className="font-bold text-foreground mb-2">{DISCUSSION_LABELS.NO_DISCUSSIONS}</h3>
        <p className="text-sm text-muted-foreground">{DISCUSSION_LABELS.NO_DISCUSSIONS_DESC}</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground pl-4">
        {DISCUSSION_LABELS.RECENT_DISCUSSIONS}
      </h3>
      {discussions.map((discussion) => (
        <DiscussionItem key={discussion.id} discussion={discussion} />
      ))}
    </div>
  )
}
