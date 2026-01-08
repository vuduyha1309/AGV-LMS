"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { ARRAY_LENGTH, DISCUSSION_LABELS } from "@/lib/constants"
import { DiscussionSummary } from "@/lib/types/discussion"
import { useMemo } from "react"

export function useDiscussionList() {
  const { discussions } = useCourseDetailContext()

  const mappedDiscussions: DiscussionSummary[] = useMemo(() => {
    return discussions.map((d) => ({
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
  }, [discussions])

  return {
    discussions: mappedDiscussions,
    isEmpty: mappedDiscussions.length === ARRAY_LENGTH.EMPTY,
  }
}
