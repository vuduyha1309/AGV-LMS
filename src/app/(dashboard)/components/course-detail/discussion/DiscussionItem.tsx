"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import { Card, CardContent } from "@/app/components/ui/card"
import { useDiscussionItem } from "@/app/hooks/discussion"
import { DISCUSSION_LABELS } from "@/lib/constants"
import { DiscussionSummary } from "@/lib/types/discussion.types"
import { ArrowRight, ThumbsUp } from "lucide-react"

interface DiscussionItemProps {
  discussion: DiscussionSummary
  onLike: (discussionId: string) => Promise<void>
  onJoin: (discussionId: string) => void
}

export function DiscussionItem({ discussion, onLike, onJoin }: DiscussionItemProps) {
  const { authorInitials, timeAgo, handleLike, handleJoin } = useDiscussionItem({
    discussion,
    onLike,
    onJoin,
  })

  return (
    <Card className="hover:shadow-lg transition-all cursor-pointer group">
      <CardContent className="p-6">
        <div className="flex gap-4">
          {/* Avatar */}
          <Avatar className="h-10 w-10">
            <AvatarImage src={discussion.author.imageUrl ?? undefined} />
            <AvatarFallback>{authorInitials}</AvatarFallback>
          </Avatar>

          {/* Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="font-bold text-sm text-foreground">{discussion.author.name}</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">
                  {timeAgo}
                </p>
              </div>
              <Badge
                variant="outline"
                className="bg-input/30 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
              >
                {DISCUSSION_LABELS.REPLY_COUNT(discussion.replyCount)}
              </Badge>
            </div>

            {/* Discussion Content */}
            <p className="text-sm text-muted-foreground leading-relaxed font-medium line-clamp-2">
              {discussion.content}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-6 mt-4">
              <button
                className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
                onClick={handleLike}
              >
                <ThumbsUp className="h-3.5 w-3.5" />
                {discussion.likeCount}
              </button>
              <button
                className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-primary"
                onClick={handleJoin}
              >
                {DISCUSSION_LABELS.JOIN_DISCUSSION}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
