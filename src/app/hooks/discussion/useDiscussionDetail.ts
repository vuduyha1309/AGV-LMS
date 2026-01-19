"use client"

import createReply from "@/app/(dashboard)/data/mutations/discussion/create-reply.mutation"
import toggleLike from "@/app/(dashboard)/data/mutations/discussion/toggle-like.mutation"
import getDiscussionDetail from "@/app/(dashboard)/data/queries/discussion/get-discussion-detail.query"
import { DiscussionDetail } from "@/lib/types/discussion.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { useCallback, useState } from "react"

interface UseDiscussionDetailReturn {
  discussion: DiscussionDetail | null
  isLoading: boolean
  replyContent: string
  isReplying: boolean
  setReplyContent: (content: string) => void
  submitReply: () => Promise<void>
  submitNestedReply: (parentId: string, content: string) => Promise<void>
  like: (id: string) => Promise<void>
  getInitials: (name: string | null) => string
  refetch: () => void
}

export function useDiscussionDetail(discussionId: string): UseDiscussionDetailReturn {
  const [replyContent, setReplyContent] = useState("")

  // Fetch discussion detail
  const [discussion, { isLoading, refetch }] = useQuery(
    getDiscussionDetail,
    { discussionId },
    { suspense: false }
  )

  const [createReplyMutation, { isPending: isReplying }] = useMutation(createReply)
  const [toggleLikeMutation] = useMutation(toggleLike)

  // Reply to topic (level 1)
  const submitReply = useCallback(async () => {
    if (!replyContent.trim()) return

    try {
      await createReplyMutation({
        parentId: discussionId,
        content: replyContent.trim(),
      })
      setReplyContent("")
      await refetch()
    } catch (error) {
      console.error("Failed to create reply:", error)
    }
  }, [replyContent, discussionId, createReplyMutation, refetch])

  // Reply to any comment (nested)
  const submitNestedReply = useCallback(
    async (parentId: string, content: string) => {
      if (!content.trim()) return

      try {
        await createReplyMutation({
          parentId,
          content: content.trim(),
        })
        await refetch()
      } catch (error) {
        console.error("Failed to create nested reply:", error)
      }
    },
    [createReplyMutation, refetch]
  )

  const like = useCallback(
    async (id: string) => {
      try {
        await toggleLikeMutation({ discussionId: id })
        await refetch()
      } catch (error) {
        console.error("Failed to toggle like:", error)
      }
    },
    [toggleLikeMutation, refetch]
  )

  const getInitials = useCallback((name: string | null) => {
    if (!name) return "?"
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }, [])

  const handleRefetch = useCallback(() => {
    void refetch()
  }, [refetch])

  return {
    discussion: discussion ?? null,
    isLoading,
    replyContent,
    isReplying,
    setReplyContent,
    submitReply,
    submitNestedReply,
    like,
    getInitials,
    refetch: handleRefetch,
  }
}
