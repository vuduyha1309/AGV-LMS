"use client"

import { useStudentCourseDetailContext } from "@/app/(dashboard)/components/student-course-detail/context/student-course-detail.context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { CourseDetailTab } from "@/app/hooks"
import { COURSE_DETAIL_TABS } from "@/lib/constants"
import { ReactNode } from "react"

interface StudentCourseTabsProps {
  contentSlot: ReactNode
  discussionSlot?: ReactNode
  infoSlot?: ReactNode
}

export function StudentCourseTabs({
  contentSlot,
  discussionSlot,
  infoSlot,
}: StudentCourseTabsProps) {
  const { activeTab, setActiveTab } = useStudentCourseDetailContext()

  return (
    <Tabs
      value={activeTab}
      onValueChange={(value) => setActiveTab(value as CourseDetailTab)}
      className="h-auto"
    >
      <TabsList className="h-9 bg-background border p-1 rounded-2xl shadow-sm mb-6 w-fit">
        <TabsTrigger value={COURSE_DETAIL_TABS.CONTENT.value} className="rounded-xl px-6">
          {COURSE_DETAIL_TABS.CONTENT.label}
        </TabsTrigger>
        <TabsTrigger value={COURSE_DETAIL_TABS.DISCUSSION.value} className="rounded-xl px-6">
          {COURSE_DETAIL_TABS.DISCUSSION.label}
        </TabsTrigger>
        <TabsTrigger value={COURSE_DETAIL_TABS.INFO.value} className="rounded-xl px-6">
          {COURSE_DETAIL_TABS.INFO.label}
        </TabsTrigger>
      </TabsList>

      <TabsContent value={COURSE_DETAIL_TABS.CONTENT.value}>{contentSlot}</TabsContent>

      <TabsContent value={COURSE_DETAIL_TABS.DISCUSSION.value}>
        {discussionSlot || (
          <div className="text-center text-muted-foreground py-12">
            Chức năng thảo luận đang được phát triển...
          </div>
        )}
      </TabsContent>

      <TabsContent value={COURSE_DETAIL_TABS.INFO.value}>
        {infoSlot || (
          <div className="text-center text-muted-foreground py-12">
            Thông tin tổng quan khóa học...
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}
