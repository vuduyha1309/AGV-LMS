import { NESTED_COMMENT_CONFIG } from "@/lib/constants"
import { useTimeAgo } from "@/lib/hooks/common"
import { ReplyData } from "@/lib/types/discussion.types"
import { useState } from "react"

interface UseDiscussionReplyProps {
  reply: ReplyData
  onReply: (parentId: string, content: string) => Promise<void>
}

export function useDiscussionReply({ reply, onReply }: UseDiscussionReplyProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(
    reply.depth >= NESTED_COMMENT_CONFIG.MAX_VISIBLE_DEPTH
  )

  const timeAgo = useTimeAgo(reply.createdAt)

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

  return {
    showReplyForm,
    setShowReplyForm,
    replyContent,
    setReplyContent,
    isSubmitting,
    isCollapsed,
    setIsCollapsed,
    timeAgo,
    handleSubmitReply,
    indentStyle,
  }
}
