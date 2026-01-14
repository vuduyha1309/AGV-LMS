"use client"

import { ARRAY_LENGTH, DISCUSSION_LABELS } from "@/lib/constants"
import { DiscussionTopicWithAuthor } from "@/lib/types/discussion.types"
import { useMemo } from "react"

interface DiscussionSummary {
  id: string
  content: string
  createdAt: Date
  likeCount: number
  replyCount: number
  author: {
    id: string
    name: string
    imageUrl: string | null
  }
}

interface UseDiscussionListProps {
  discussions: DiscussionTopicWithAuthor[]
}

export function useDiscussionList({ discussions }: UseDiscussionListProps) {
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
