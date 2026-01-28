"use client"

import { CourseContent } from "@/app/(dashboard)/components/course-detail/content/CourseContent"
import {
  CourseDetailProvider as ContextProvider,
  useCourseDetailContext,
} from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { CourseDetailHeader as HeaderComponent } from "@/app/(dashboard)/components/course-detail/CourseDetailHeader"
import { CourseDetailTabs as TabsComponent } from "@/app/(dashboard)/components/course-detail/CourseDetailTabs"
import { CourseNeedHelp } from "@/app/(dashboard)/components/course-detail/CourseNeedHelp"
import { CourseCurriculum } from "@/app/(dashboard)/components/course-detail/curriculum/CourseCurriculum"
import { CourseDiscussion } from "@/app/(dashboard)/components/course-detail/discussion/CourseDiscussion"
import { CourseOverview } from "@/app/(dashboard)/components/course-detail/overview/CourseOverview"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useStudentAssignmentActions } from "@/lib/hooks/assignment/useStudentAssignmentActions"
import { useTeacherCourseDetailActions } from "@/lib/hooks/course"
import { ReactNode } from "react"

// --- Tabs Content ---

function ContentTab() {
  const { course, selectedLesson, setSelectedLesson, viewDiscussion, courseId } =
    useCourseDetailContext()
  const { handleViewAssignment } = useStudentAssignmentActions()

  const { handleLessonClick } = useTeacherCourseDetailActions({
    courseId,
    course,
    selectedLessonId: selectedLesson?.id,
    selectedAssignmentId: selectedLesson?.assignmentId ?? undefined,
  })

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content - 2/3 */}
      <div className="lg:col-span-2 space-y-6">
        <CourseContent
          selectedLesson={selectedLesson}
          description={course?.description ?? undefined}
          onLessonClick={handleLessonClick}
          onStartAssignment={() => {
            if (selectedLesson?.assignmentId) {
              handleViewAssignment(selectedLesson.assignmentId, null, selectedLesson.id)
            }
          }}
          hidePreview={true}
        />
      </div>

      {/* Sidebar - 1/3 */}
      <div className="space-y-6 px-6">
        <CourseCurriculum
          modules={course?.modules || []}
          selectedLesson={selectedLesson}
          onLessonSelect={setSelectedLesson}
        />
        <CourseNeedHelp onViewDiscussion={viewDiscussion} />
      </div>
    </div>
  )
}

function DiscussionTab() {
  const { discussions, createTopic, isCreating, like, joinDiscussion } = useCourseDetailContext()

  return (
    <CourseDiscussion
      discussions={discussions}
      onCreateTopic={createTopic}
      isCreating={isCreating}
      onLike={like}
      onJoin={joinDiscussion}
    />
  )
}

function InfoTab() {
  const { course } = useCourseDetailContext()
  if (!course) return <DashboardLoading />
  return <CourseOverview course={{ ...course, enrollment: null }} />
}

// --- Main Layout ---

function Main({ children }: { children: ReactNode }) {
  const { isLoading, error, course } = useCourseDetailContext()

  if (error) throw error
  if (isLoading || !course) return <DashboardLoading />

  return <div className="space-y-6 px-4 lg:px-6">{children}</div>
}

// --- Header Wrapper ---

function Header() {
  const { course, courseId, selectedLesson } = useCourseDetailContext()

  const { handleEditClick, handleStudentsClick, handleGradebookClick } =
    useTeacherCourseDetailActions({
      courseId,
      course,
      selectedLessonId: selectedLesson?.id,
      selectedAssignmentId: selectedLesson?.assignmentId ?? undefined,
    })

  if (!course) return null

  return (
    <HeaderComponent
      title={course.title}
      status={course.status}
      onEditClick={handleEditClick}
      onStudentsClick={handleStudentsClick}
      onGradebookClick={handleGradebookClick}
    />
  )
}

// --- Tabs Wrapper ---

function Tabs() {
  return (
    <TabsComponent
      contentSlot={<ContentTab />}
      discussionSlot={<DiscussionTab />}
      infoSlot={<InfoTab />}
    />
  )
}

// --- Export ---

export const TeacherCourseDetail = {
  Provider: ContextProvider,
  Main,
  Header,
  Tabs,
}
