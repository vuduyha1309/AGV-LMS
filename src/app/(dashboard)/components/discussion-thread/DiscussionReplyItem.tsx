"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import { Card, CardContent } from "@/app/components/ui/card"
import { DISCUSSION_THREAD_LABELS } from "@/lib/constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { ReplyData } from "@/lib/types/discussion.types"
import { CornerDownRight } from "lucide-react"

interface DiscussionReplyItemProps {
  reply: ReplyData
  onLike: (id: string) => void
  getInitials: (name: string | null) => string
}

export function DiscussionReplyItem({ reply, onLike, getInitials }: DiscussionReplyItemProps) {
  return (
    <div className="flex gap-4 animate-in slide-in-from-left-2 duration-300">
      <div className="mt-4">
        <CornerDownRight className="h-5 w-5 text-muted-foreground/30" />
      </div>
      <Card className="flex-1 bg-card border-border shadow-sm rounded-2xl hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={reply.author.imageUrl ?? undefined} />
                <AvatarFallback className="text-sm font-bold">
                  {getInitials(reply.author.name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <span className="text-sm font-bold text-foreground">
                  {reply.author.name ?? "Unknown"}
                </span>
                <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest block">
                  {formatTimeAgo(reply.createdAt)}
                </span>
              </div>
            </div>
            <Badge
              variant="outline"
              className="h-6 text-[9px] font-black uppercase tracking-widest"
            >
              {DISCUSSION_THREAD_LABELS.REPLY_BADGE}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed font-medium">
            {reply.content}
          </p>
          <div className="flex items-center gap-6 mt-6 pt-4 border-t border-border/50">
            <button
              className="text-[9px] font-black text-muted-foreground hover:text-primary tracking-[0.2em] uppercase"
              onClick={() => onLike(reply.id)}
            >
              {DISCUSSION_THREAD_LABELS.LIKE_ACTION(reply.likeCount)}
            </button>
            <button className="text-[9px] font-black text-muted-foreground hover:text-primary tracking-[0.2em] uppercase">
              {DISCUSSION_THREAD_LABELS.REPORT_ACTION}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
