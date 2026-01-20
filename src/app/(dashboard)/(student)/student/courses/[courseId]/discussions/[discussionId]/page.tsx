"use client"

import { DiscussionMainPost } from "@/app/(dashboard)/components/discussion-thread/DiscussionMainPost"
import { DiscussionReplyInput } from "@/app/(dashboard)/components/discussion-thread/DiscussionReplyInput"
import { DiscussionReplyList } from "@/app/(dashboard)/components/discussion-thread/DiscussionReplyList"
import { DiscussionThreadHeader } from "@/app/(dashboard)/components/discussion-thread/DiscussionThreadHeader"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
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
  } = useDiscussionDetail(discussionId)

  if (isLoading || !discussion) {
    return <DashboardLoading />
  }

  return (
    <div className="px-4 lg:px-6 space-y-8 pb-20">
      <DiscussionThreadHeader />

      <DiscussionMainPost discussion={discussion} onLike={like} />

      <DiscussionReplyList replies={discussion.replies} onLike={like} onReply={submitNestedReply} />

      <DiscussionReplyInput
        value={replyContent}
        onChange={setReplyContent}
        onSubmit={submitReply}
        isSubmitting={isReplying}
      />
    </div>
  )
}
