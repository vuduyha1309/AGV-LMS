"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { Card, CardContent } from "@/app/components/ui/card"
import { Textarea } from "@/app/components/ui/textarea"
import {
  ARRAY_LENGTH,
  DISCUSSION_THREAD_LABELS,
  NESTED_COMMENT_CONFIG,
  NESTED_COMMENT_LABELS,
} from "@/lib/constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { ReplyData } from "@/lib/types/discussion.types"
import { ChevronDown, ChevronUp, CornerDownRight, MessageSquare } from "lucide-react"
import { useState } from "react"

interface DiscussionReplyItemProps {
  reply: ReplyData
  onLike: (id: string) => void
  onReply: (parentId: string, content: string) => Promise<void>
  getInitials: (name: string | null) => string
}

// eslint-disable-next-line max-lines-per-function
export function DiscussionReplyItem({
  reply,
  onLike,
  onReply,
  getInitials,
}: DiscussionReplyItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(
    reply.depth >= NESTED_COMMENT_CONFIG.MAX_VISIBLE_DEPTH
  )

  const handleSubmitReply = async () => {
    if (!replyContent.trim()) return

    setIsSubmitting(true)
    try {
      await onReply(reply.id, replyContent)
      setReplyContent("")
      setShowReplyForm(false)
    } finally {
      setIsSubmitting(false)
    }
  }

  const indentStyle = {
    marginLeft: `${
      Math.min(reply.depth, NESTED_COMMENT_CONFIG.MAX_VISIBLE_DEPTH) *
      NESTED_COMMENT_CONFIG.INDENT_PX
    }px`,
  }

  return (
    <div className="animate-in slide-in-from-left-2 duration-300" style={indentStyle}>
      <div className="flex gap-4">
        <div className="mt-4">
          <CornerDownRight className="h-5 w-5 text-muted-foreground/30" />
        </div>
        <Card className="flex-1 bg-card border-border shadow-sm rounded-2xl hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            {/* Header */}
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

            {/* Content */}
            <p className="text-sm text-muted-foreground leading-relaxed font-medium">
              {reply.content}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-6 mt-6 pt-4 border-t border-border/50">
              <button
                className="text-[9px] font-black text-muted-foreground hover:text-primary tracking-[0.2em] uppercase"
                onClick={() => onLike(reply.id)}
              >
                {DISCUSSION_THREAD_LABELS.LIKE_ACTION(reply.likeCount)}
              </button>
              <button
                className="text-[9px] font-black text-muted-foreground hover:text-primary tracking-[0.2em] uppercase flex items-center gap-1"
                onClick={() => setShowReplyForm(!showReplyForm)}
              >
                <MessageSquare className="h-3 w-3" />
                {NESTED_COMMENT_LABELS.REPLY}
              </button>
              <button className="text-[9px] font-black text-muted-foreground hover:text-primary tracking-[0.2em] uppercase">
                {DISCUSSION_THREAD_LABELS.REPORT_ACTION}
              </button>
            </div>

            {/* Reply Form */}
            {showReplyForm && (
              <div className="mt-4 pt-4 border-t border-border/50 space-y-3">
                <p className="text-xs text-muted-foreground">
                  {NESTED_COMMENT_LABELS.REPLYING_TO(reply.author.name ?? "Unknown")}
                </p>
                <Textarea
                  value={replyContent}
                  onChange={(e) => setReplyContent(e.target.value)}
                  placeholder={DISCUSSION_THREAD_LABELS.REPLY_PLACEHOLDER}
                  className="min-h-[80px] resize-none"
                />
                <div className="flex gap-2 justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setShowReplyForm(false)
                      setReplyContent("")
                    }}
                  >
                    {NESTED_COMMENT_LABELS.CANCEL}
                  </Button>
                  <Button size="sm" onClick={handleSubmitReply} disabled={isSubmitting}>
                    {NESTED_COMMENT_LABELS.REPLY}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Nested Replies */}
      {reply.replies && reply.replies.length > ARRAY_LENGTH.HAS_ITEMS && (
        <div className="mt-4">
          {isCollapsed ? (
            <button
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1 ml-12"
              onClick={() => setIsCollapsed(false)}
            >
              <ChevronDown className="h-4 w-4" />
              {NESTED_COMMENT_LABELS.VIEW_REPLIES(reply.replyCount)}
            </button>
          ) : (
            <>
              {reply.depth >= NESTED_COMMENT_CONFIG.MAX_VISIBLE_DEPTH - 1 && (
                <button
                  className="text-xs font-bold text-muted-foreground hover:underline flex items-center gap-1 ml-12 mb-4"
                  onClick={() => setIsCollapsed(true)}
                >
                  <ChevronUp className="h-4 w-4" />
                  {NESTED_COMMENT_LABELS.COLLAPSE}
                </button>
              )}
              <div className="space-y-4">
                {reply.replies.map((nestedReply) => (
                  <DiscussionReplyItem
                    key={nestedReply.id}
                    reply={nestedReply}
                    onLike={onLike}
                    onReply={onReply}
                    getInitials={getInitials}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
