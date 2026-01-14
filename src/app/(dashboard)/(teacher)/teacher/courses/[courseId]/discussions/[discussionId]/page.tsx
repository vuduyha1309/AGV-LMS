"use client"

import { DiscussionMainPost } from "@/app/(dashboard)/components/discussion-thread/DiscussionMainPost"
import { DiscussionReplyInput } from "@/app/(dashboard)/components/discussion-thread/DiscussionReplyInput"
import { DiscussionReplyList } from "@/app/(dashboard)/components/discussion-thread/DiscussionReplyList"
import { DiscussionThreadHeader } from "@/app/(dashboard)/components/discussion-thread/DiscussionThreadHeader"
import { Skeleton } from "@/app/components/ui/skeleton"
import { useDiscussionDetail } from "@/app/hooks/discussion"
import { useParams } from "next/navigation"

export default function DiscussionDetailPage() {
  const params = useParams()
  const discussionId = params.discussionId as string

  const {
    discussion,
    isLoading,
    replyContent,
    isReplying,
    setReplyContent,
    submitReply,
    submitNestedReply,
    like,
    getInitials,
  } = useDiscussionDetail(discussionId)

  if (isLoading || !discussion) {
    return (
      <div className="px-4 lg:px-6 space-y-8 pb-20">
        <Skeleton className="h-10 w-[300px]" />
        <Skeleton className="h-[300px] w-full rounded-3xl" />
      </div>
    )
  }

  return (
    <div className="px-4 lg:px-6 space-y-8 pb-20">
      <DiscussionThreadHeader />

      <DiscussionMainPost discussion={discussion} onLike={like} getInitials={getInitials} />

      <DiscussionReplyList
        replies={discussion.replies}
        onLike={like}
        onReply={submitNestedReply}
        getInitials={getInitials}
      />

      <DiscussionReplyInput
        value={replyContent}
        onChange={setReplyContent}
        onSubmit={submitReply}
        isSubmitting={isReplying}
      />
    </div>
  )
}

