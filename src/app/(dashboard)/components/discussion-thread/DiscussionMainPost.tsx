"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { DISCUSSION_THREAD_LABELS } from "@/lib/constants"
import { getInitials } from "@/lib/helpers/name-init"
import { useDiscussionMainPost } from "@/lib/hooks/discussion/useDiscussionMainPost"
import { DiscussionDetail } from "@/lib/types/discussion.types"
import { MessageSquare, MoreVertical, ThumbsUp } from "lucide-react"

interface DiscussionMainPostProps {
  discussion: DiscussionDetail
  onLike: (id: string) => void
}

export function DiscussionMainPost({ discussion, onLike }: DiscussionMainPostProps) {
  const { timeAgo } = useDiscussionMainPost({ discussion })

  return (
    <Card className="flex flex-col py-6 gap-6 border-primary/10 shadow-xl shadow-primary/5 rounded-3xl overflow-hidden">
      <CardHeader className="flex flex-row gap-2 rounded-t-xl px-6 items-start justify-between pb-6 border-b bg-muted/30">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={discussion.author.imageUrl ?? undefined} />
            <AvatarFallback className="text-lg font-bold">
              {getInitials(discussion.author.name)}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold text-foreground">{discussion.author.name ?? "Unknown"}</p>
            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">
              {timeAgo}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="pt-8 px-8 space-y-6">
        <p className="text-xl text-foreground leading-relaxed font-medium">{discussion.content}</p>
        <div className="flex items-center gap-6 pt-6 border-t border-border">
          <button
            className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            onClick={() => onLike(discussion.id)}
          >
            <ThumbsUp className="h-4 w-4" />
            {DISCUSSION_THREAD_LABELS.LIKES(discussion.likeCount)}
          </button>
          <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            {DISCUSSION_THREAD_LABELS.REPLIES(discussion.replyCount)}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
