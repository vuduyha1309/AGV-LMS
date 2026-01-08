"use client"

import { DiscussionCreateCard } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionCreateCard"
import { DiscussionList } from "@/app/(dashboard)/components/course-detail/discussion/DiscussionList"

export function CourseDiscussion() {
  return (
    <div className="space-y-6 px-4 lg:px-6">
      <DiscussionCreateCard />
      <DiscussionList />
    </div>
  )
}
