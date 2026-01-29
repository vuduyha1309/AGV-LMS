import { DISCUSSION_LABELS } from "@/lib/constants"
import { useTimeAgo } from "@/lib/hooks/common"
import { DiscussionSummary } from "@/lib/types/discussion.types"
import { useCallback, useMemo } from "react"

interface UseDiscussionItemProps {
  discussion: DiscussionSummary
  onLike: (discussionId: string) => Promise<void>
  onJoin: (discussionId: string) => void
}

export function useDiscussionItem({ discussion, onLike, onJoin }: UseDiscussionItemProps) {
  const authorInitials = useMemo(() => {
    return (discussion.author.name ?? DISCUSSION_LABELS.UNKNOWN_AUTHOR)
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }, [discussion.author.name])

  const timeAgo = useTimeAgo(discussion.createdAt)

  const handleLike = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      void onLike(discussion.id)
    },
    [discussion.id, onLike]
  )

  const handleJoin = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      onJoin(discussion.id)
    },
    [discussion.id, onJoin]
  )

  return {
    authorInitials,
    timeAgo,
    handleLike,
    handleJoin,
  }
}
