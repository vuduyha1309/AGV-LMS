"use client"

import { CourseContent } from "@/app/(dashboard)/components/course-detail/content/CourseContent"
import { CourseNeedHelp } from "@/app/(dashboard)/components/course-detail/CourseNeedHelp"
import { CourseCurriculum } from "@/app/(dashboard)/components/course-detail/curriculum/CourseCurriculum"
import { CourseDiscussion } from "@/app/(dashboard)/components/course-detail/discussion/CourseDiscussion"
import { CourseOverview } from "@/app/(dashboard)/components/course-detail/overview/CourseOverview"
import {
  StudentCourseDetailProvider as ContextProvider,
  useStudentCourseDetailContext,
} from "@/app/(dashboard)/components/student-course-detail/context/student-course-detail.context"
import { StudentCourseDetailHeader as HeaderComponent } from "@/app/(dashboard)/components/student-course-detail/StudentCourseDetailHeader"
import { StudentCourseTabs as TabsComponent } from "@/app/(dashboard)/components/student-course-detail/StudentCourseTabs"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { STUDENT_ROUTES } from "@/lib/constants"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { ReactNode, useCallback } from "react"

// --- Tabs Content ---

function ContentTab() {
  const router = useRouter()
  const { course, selectedLesson, setSelectedLesson, viewDiscussion, courseId } =
    useStudentCourseDetailContext()

  const handleFocusModeClick = useCallback(() => {
    if (selectedLesson) {
      router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, selectedLesson.id) as Route)
    }
  }, [selectedLesson, router, courseId])

  const handleStartAssignment = useCallback(() => {
    if (selectedLesson) {
      router.push(STUDENT_ROUTES.ASSIGNMENT.VIEW(selectedLesson.assignmentId ?? "") as Route)
    }
  }, [selectedLesson, router])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content - 2 cols */}
      <div className="lg:col-span-2 space-y-6">
        <CourseContent
          selectedLesson={selectedLesson}
          description={course?.description || undefined}
          onLessonClick={handleFocusModeClick}
          onStartAssignment={handleStartAssignment}
          hidePreview={true}
        />
      </div>

      {/* Sidebar - 1 col */}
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
  const { discussions, createTopic, isCreating, like, joinDiscussion } =
    useStudentCourseDetailContext()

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
  const { course } = useStudentCourseDetailContext()
  if (!course) return null
  return <CourseOverview course={course} />
}

// --- Main Layout ---

function Main({ children }: { children: ReactNode }) {
  const { isLoading, error, course } = useStudentCourseDetailContext()

  if (error) throw error
  if (isLoading || !course) return <DashboardLoading />

  return <div className="space-y-6 px-4 lg:px-6">{children}</div>
}

// --- Header Wrapper ---

function Header() {
  const router = useRouter()
  const { course, selectedLesson, courseId } = useStudentCourseDetailContext()

  const handleFocusModeClick = useCallback(() => {
    if (selectedLesson) {
      router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, selectedLesson.id) as Route)
    }
  }, [selectedLesson, router, courseId])

  if (!course) return null

  return <HeaderComponent title={course.title} onFocusModeClick={handleFocusModeClick} />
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

export const StudentCourseDetail = {
  Provider: ContextProvider,
  Main,
  Header,
  Tabs,
}
