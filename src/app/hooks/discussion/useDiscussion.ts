"use client"

import createDiscussion from "@/app/(dashboard)/data/mutations/discussion/create-discussion.mutation"
import toggleLike from "@/app/(dashboard)/data/mutations/discussion/toggle-like.mutation"
import getCourseDiscussions from "@/app/(dashboard)/data/queries/discussion/get-course-discussions.query"
import { ROLE_DISCUSSION_ROUTES } from "@/lib/constants"
import { DiscussionSummary } from "@/lib/types/discussion.types"
import { useMutation, useQuery } from "@blitzjs/rpc"
import { UserRole } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useCallback } from "react"

interface UseDiscussionOptions {
  courseId: string
  role: UserRole
}

interface UseDiscussionReturn {
  discussions: DiscussionSummary[]
  isLoading: boolean
  isCreating: boolean
  createTopic: (content: string) => Promise<void>
  joinDiscussion: (discussionId: string) => void
  like: (discussionId: string) => Promise<void>
  refetch: () => Promise<void>
}

export function useDiscussion({ courseId, role }: UseDiscussionOptions): UseDiscussionReturn {
  const router = useRouter()

  // Fetch discussions
  const [data, { isLoading, refetch }] = useQuery(
    getCourseDiscussions,
    { courseId },
    { suspense: false }
  )

  // Mutations
  const [createDiscussionMutation, { isPending: isCreating }] = useMutation(createDiscussion)
  const [toggleLikeMutation] = useMutation(toggleLike)

  const createTopic = useCallback(
    async (content: string) => {
      try {
        await createDiscussionMutation({ courseId, content })
        await refetch()
      } catch (error) {
        console.error("Failed to create discussion:", error)
      }
    },
    [courseId, createDiscussionMutation, refetch]
  )

  const joinDiscussion = useCallback(
    (discussionId: string) => {
      const getRoute = ROLE_DISCUSSION_ROUTES[role]
      if (!getRoute) return
      router.push(getRoute(courseId, discussionId) as Route)
    },
    [courseId, router, role]
  )

  const like = useCallback(
    async (discussionId: string) => {
      try {
        await toggleLikeMutation({ discussionId })
        await refetch()
      } catch (error) {
        console.error("Failed to toggle like:", error)
      }
    },
    [toggleLikeMutation, refetch]
  )

  const handleRefetch = useCallback(async () => {
    await refetch()
  }, [refetch])

  return {
    discussions: data ?? [],
    isLoading,
    isCreating,
    createTopic,
    joinDiscussion,
    like,
    refetch: handleRefetch,
  }
}
