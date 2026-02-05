"use client"

import { DiscussionItem } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionItem"
import { EmptyState } from "@/components/shared/empty-state"
import { ARRAY_LENGTH, DISCUSSION_LABELS } from "@/lib/constants"
import { DiscussionSummary, DiscussionTopicWithAuthor } from "@/lib/types/discussion.types"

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
      <EmptyState
        variant="discussion"
        title={DISCUSSION_LABELS.NO_DISCUSSIONS}
        description={DISCUSSION_LABELS.NO_DISCUSSIONS_DESC}
      />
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
