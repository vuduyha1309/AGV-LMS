import { useTimeAgo } from "@/lib/hooks/common"
import { DiscussionDetail } from "@/lib/types/discussion.types"

interface UseDiscussionMainPostProps {
  discussion: DiscussionDetail
}

export function useDiscussionMainPost({ discussion }: UseDiscussionMainPostProps) {
  const timeAgo = useTimeAgo(discussion.createdAt)

  return {
    timeAgo,
  }
}
