"use client"

import { CourseContent } from "@/app/(dashboard)/components/course-detail/content/CourseContent"
import { CourseNeedHelp } from "@/app/(dashboard)/components/course-detail/CourseNeedHelp"
import { CourseCurriculum } from "@/app/(dashboard)/components/course-detail/curriculum/CourseCurriculum"
import { CourseDiscussion } from "@/app/(dashboard)/components/course-detail/discussion/CourseDiscussion"
import { CourseOverview } from "@/app/(dashboard)/components/course-detail/overview/CourseOverview"
import {
  StudentCourseDetailProvider,
  useStudentCourseDetailContext,
} from "@/app/(dashboard)/components/student-course-detail/context/student-course-detail.context"
import { StudentCourseDetailHeader } from "@/app/(dashboard)/components/student-course-detail/StudentCourseDetailHeader"
import { StudentCourseTabs } from "@/app/(dashboard)/components/student-course-detail/StudentCourseTabs"
import { STUDENT_ROUTES } from "@/lib/constants"
import { Route } from "next"
import { useRouter } from "next/navigation"

interface StudentCourseDetailPageProps {
  courseId: string
}

export function StudentCourseDetailPage({ courseId }: StudentCourseDetailPageProps) {
  return (
    <StudentCourseDetailProvider courseId={courseId}>
      <StudentCourseDetailContent courseId={courseId} />
    </StudentCourseDetailProvider>
  )
}

function StudentCourseDetailContent({ courseId }: { courseId: string }) {
  const router = useRouter()
  const {
    course,
    isLoading,
    selectedLesson,
    setSelectedLesson,
    viewDiscussion,
    refetch,
    // Discussion props
    discussions,
    createTopic,
    isCreating,
    like,
    joinDiscussion,
  } = useStudentCourseDetailContext()

  const handleFocusModeClick = () => {
    if (selectedLesson) {
      router.push(STUDENT_ROUTES.LESSONS.VIEW(courseId, selectedLesson.id) as Route)
    }
  }

  const handleStartAssignment = () => {
    if (selectedLesson) {
      console.log("selectedLesson", selectedLesson)
      router.push(STUDENT_ROUTES.ASSIGNMENT.VIEW(selectedLesson.assignmentId ?? "") as Route)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Đang tải khóa học...</div>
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
      <StudentCourseDetailHeader title={course.title} onFocusModeClick={handleFocusModeClick} />

      {/* Tabs */}
      <StudentCourseTabs
        contentSlot={
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content - 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              <CourseContent
                selectedLesson={selectedLesson}
                description={course.description || undefined}
                onLessonClick={handleFocusModeClick}
                onRefetch={refetch}
                onStartAssignment={handleStartAssignment}
              />
            </div>

            {/* Sidebar - 1 col */}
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
        infoSlot={<CourseOverview course={course} />}
      />
    </div>
  )
}
