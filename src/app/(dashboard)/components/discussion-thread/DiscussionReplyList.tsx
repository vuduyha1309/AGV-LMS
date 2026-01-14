"use client"

import { DiscussionReplyItem } from "@/app/(dashboard)/components/discussion-thread/DiscussionReplyItem"
import { ARRAY_LENGTH, DISCUSSION_THREAD_LABELS } from "@/lib/constants"
import { ReplyData } from "@/lib/types/discussion.types"
import { MessageSquare } from "lucide-react"

interface DiscussionReplyListProps {
  replies: ReplyData[]
  onLike: (id: string) => void
  onReply: (parentId: string, content: string) => Promise<void>
  getInitials: (name: string | null) => string
}

export function DiscussionReplyList({
  replies,
  onLike,
  onReply,
  getInitials,
}: DiscussionReplyListProps) {
  return (
    <div className="space-y-6 pt-4">
      <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground pl-4">
        {DISCUSSION_THREAD_LABELS.COMMUNITY_RESPONSES}
      </h3>

      {replies.length === ARRAY_LENGTH.EMPTY ? (
        <div className="text-center py-8">
          <MessageSquare className="h-10 w-10 mx-auto mb-3 text-muted-foreground/50" />
          <p className="font-bold text-foreground">{DISCUSSION_THREAD_LABELS.NO_REPLIES}</p>
          <p className="text-sm text-muted-foreground">
            {DISCUSSION_THREAD_LABELS.NO_REPLIES_DESC}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {replies.map((reply) => (
            <DiscussionReplyItem
              key={reply.id}
              reply={reply}
              onLike={onLike}
              onReply={onReply}
              getInitials={getInitials}
            />
          ))}
        </div>
      )}
    </div>
  )
}
