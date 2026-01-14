"use client"

import { DiscussionCreateCard } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionCreateCard"
import { DiscussionList } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionList"
import { DiscussionTopicWithAuthor } from "@/lib/types/discussion.types"

interface CourseDiscussionProps {
  discussions: DiscussionTopicWithAuthor[]
  onCreateTopic: (content: string) => Promise<void>
  isCreating: boolean
  onLike: (discussionId: string) => Promise<void>
  onJoin: (discussionId: string) => void
}

export function CourseDiscussion({
  discussions,
  onCreateTopic,
  isCreating,
  onLike,
  onJoin,
}: CourseDiscussionProps) {
  return (
    <div className="space-y-6 px-4 lg:px-6">
      <DiscussionCreateCard onCreateTopic={onCreateTopic} isCreating={isCreating} />
      <DiscussionList discussions={discussions} onLike={onLike} onJoin={onJoin} />
    </div>
  )
}
