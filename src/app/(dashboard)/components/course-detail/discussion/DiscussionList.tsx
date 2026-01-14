"use client"

import { DiscussionItem } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionItem"
import { ARRAY_LENGTH, DISCUSSION_LABELS } from "@/lib/constants"
import { DiscussionSummary, DiscussionTopicWithAuthor } from "@/lib/types/discussion.types"
import { MessageCircle } from "lucide-react"

interface DiscussionListProps {
  discussions: DiscussionTopicWithAuthor[]
  onLike: (discussionId: string) => Promise<void>
  onJoin: (discussionId: string) => void
}

export function DiscussionList({ discussions, onLike, onJoin }: DiscussionListProps) {
  const mappedDiscussions: DiscussionSummary[] = discussions.map((d) => ({
    id: d.id,
    content: d.content,
    createdAt: d.createdAt,
    likeCount: d.likeCount,
    replyCount: d.replyCount,
    author: {
      id: d.author.id,
      name: d.author.name ?? DISCUSSION_LABELS.UNKNOWN_AUTHOR,
      imageUrl: d.author.imageUrl ?? null,
    },
  }))

  if (mappedDiscussions.length === ARRAY_LENGTH.EMPTY) {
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
      {mappedDiscussions.map((discussion) => (
        <DiscussionItem
          key={discussion.id}
          discussion={discussion}
          onLike={onLike}
          onJoin={onJoin}
        />
      ))}
    </div>
  )
}
