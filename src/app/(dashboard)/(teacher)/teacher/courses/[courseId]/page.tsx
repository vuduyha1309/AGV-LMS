"use client"

import { CourseContent } from "@/app/(dashboard)/components/course-detail/content/CourseContent"
import {
  CourseDetailProvider,
  useCourseDetailContext,
} from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { CourseDetailHeader } from "@/app/(dashboard)/components/course-detail/CourseDetailHeader"
import { CourseDetailTabs } from "@/app/(dashboard)/components/course-detail/CourseDetailTabs"
import { CourseNeedHelp } from "@/app/(dashboard)/components/course-detail/CourseNeedHelp"
import { CourseCurriculum } from "@/app/(dashboard)/components/course-detail/curriculum/CourseCurriculum"
import { CourseDiscussion } from "@/app/(dashboard)/components/course-detail/discussion/CourseDiscussion"
import { CourseOverview } from "@/app/(dashboard)/components/course-detail/overview/CourseOverview"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { useTeacherCourseDetailActions } from "@/app/hooks/course"
import { useParams } from "next/navigation"

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <CourseDetailProvider courseId={courseId}>
      <CourseDetailPageContent />
    </CourseDetailProvider>
  )
}

function CourseDetailPageContent() {
  const {
    course,
    isLoading,
    courseId,
    selectedLesson,
    setSelectedLesson,
    viewDiscussion,
    markLessonAsCompleted,
    discussions,
    createTopic,
    isCreating,
    like,
    joinDiscussion,
  } = useCourseDetailContext()

  const {
    handleLessonClick,
    handleEditClick,
    handleStudentsClick,
    handleGradebookClick,
    handleAssignmentClick,
  } = useTeacherCourseDetailActions({
    courseId,
    course,
    selectedLessonId: selectedLesson?.id,
    selectedAssignmentId: selectedLesson?.assignmentId ?? undefined,
  })

  if (isLoading) {
    return <DashboardLoading />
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
      <CourseDetailHeader
        title={course.title}
        status={course.status}
        onEditClick={handleEditClick}
        onStudentsClick={handleStudentsClick}
        onGradebookClick={handleGradebookClick}
      />

      {/* Tabs */}
      <CourseDetailTabs
        contentSlot={
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2/3 */}
            <div className="lg:col-span-2 space-y-6">
              <CourseContent
                selectedLesson={selectedLesson}
                description={course.description ?? undefined}
                onLessonClick={handleLessonClick}
                onMarkComplete={markLessonAsCompleted}
                onStartAssignment={handleAssignmentClick}
              />
            </div>

            {/* Sidebar - 1/3 */}
            <div className="space-y-6 px-6">
              <CourseCurriculum
                modules={course.modules}
                selectedLesson={selectedLesson}
                onLessonSelect={setSelectedLesson}
              />
              <CourseNeedHelp onViewDiscussion={viewDiscussion} />
            </div>
          </div>
        }
        discussionSlot={
          <CourseDiscussion
            discussions={discussions}
            onCreateTopic={createTopic}
            isCreating={isCreating}
            onLike={like}
            onJoin={joinDiscussion}
          />
        }
        infoSlot={<CourseOverview course={{ ...course, enrollment: null }} />}
      />
    </div>
  )
}
