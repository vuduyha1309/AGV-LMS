"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { DISCUSSION_LABELS } from "@/lib/constants"
import { formatTimeAgo } from "@/lib/helpers/time-format"
import { DiscussionSummary } from "@/lib/types/discussion"
import { useCallback, useMemo } from "react"

export function useDiscussionItem(discussion: DiscussionSummary) {
  const { joinDiscussion, like } = useCourseDetailContext()

  const authorInitials = useMemo(() => {
    return (discussion.author.name ?? DISCUSSION_LABELS.UNKNOWN_AUTHOR)
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }, [discussion.author.name])

  const timeAgo = useMemo(() => formatTimeAgo(discussion.createdAt), [discussion.createdAt])

  const handleLike = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      void like(discussion.id)
    },
    [discussion.id, like]
  )

  const handleJoin = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      joinDiscussion(discussion.id)
    },
    [discussion.id, joinDiscussion]
  )

  return {
    authorInitials,
    timeAgo,
    handleLike,
    handleJoin,
  }
}
