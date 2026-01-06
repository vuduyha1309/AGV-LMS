"use client"

import { CourseContent } from "@/app/(dashboard)/components/course-detail/CourseContent"
import { CourseCurriculum } from "@/app/(dashboard)/components/course-detail/CourseCurriculum"
import { CourseDetailHeader } from "@/app/(dashboard)/components/course-detail/CourseDetailHeader"
import { CourseDetailTabs } from "@/app/(dashboard)/components/course-detail/CourseDetailTabs"
import { CourseNeedHelp } from "@/app/(dashboard)/components/course-detail/CourseNeedHelp"
import { Skeleton } from "@/app/components/ui/skeleton"
import { useCourseDetail } from "@/app/hooks/useCourseDetail"
import { COURSE_DETAIL_TABS, TEACHER_ROUTES } from "@/lib/constants"
import { useParams, useRouter } from "next/navigation"

export default function CourseDetailPage() {
  const router = useRouter()
  const params = useParams()
  const courseId = params.courseId as string

  const { course, isLoading, selectedLesson, activeTab, setSelectedLesson, setActiveTab } =
    useCourseDetail(courseId)

  const handleEditClick = () => {
    router.push(TEACHER_ROUTES.COURSES.EDIT(courseId))
  }

  const handleViewDiscussion = () => {
    setActiveTab(COURSE_DETAIL_TABS.DISCUSSION.value)
  }

  if (isLoading) {
    return (
      <div className="space-y-6 px-4 lg:px-6">
        <Skeleton className="h-10 w-[400px]" />
        <Skeleton className="h-[400px] w-full rounded-2xl" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <p className="text-muted-foreground">Không tìm thấy khóa học</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 px-4 lg:px-6">
      {/* Header */}
      <CourseDetailHeader title={course.title} onEditClick={handleEditClick} />

      {/* Tabs */}
      <CourseDetailTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
        contentSlot={
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2/3 */}
            <div className="lg:col-span-2 space-y-6">
              <CourseContent
                selectedLesson={selectedLesson}
                description={course.description ?? undefined}
              />
            </div>

            {/* Sidebar - 1/3 */}
            <div className="space-y-6 px-6">
              <CourseCurriculum
                modules={course.modules}
                selectedLesson={selectedLesson}
                onLessonSelect={setSelectedLesson}
              />
              <CourseNeedHelp onViewDiscussion={handleViewDiscussion} />
            </div>
          </div>
        }
      />
    </div>
  )
}
