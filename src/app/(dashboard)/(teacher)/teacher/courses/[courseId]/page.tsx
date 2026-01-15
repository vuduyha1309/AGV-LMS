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
import { Skeleton } from "@/app/components/ui/skeleton"
import { TEACHER_ROUTES } from "@/lib/constants"
import { CourseDetailData } from "@/lib/types/course.types"
import { Route } from "next"
import { useParams, useRouter } from "next/navigation"

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <CourseDetailProvider courseId={courseId}>
      <CourseDetailPageContent />
    </CourseDetailProvider>
  )
}

// eslint-disable-next-line max-lines-per-function
function CourseDetailPageContent() {
  const router = useRouter()
  const {
    course,
    isLoading,
    courseId,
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
  } = useCourseDetailContext()
  const courseData = {
    ...course,
    enrollment: null,
  } as CourseDetailData

  const handleLessonClick = () => {
    if (selectedLesson) {
      router.push(TEACHER_ROUTES.LESSONS.VIEW(courseId, selectedLesson.id) as Route)
    }
  }

  const handleEditClick = () => {
    router.push(TEACHER_ROUTES.COURSES.EDIT(courseId) as Route)
  }

  const handleStudentsClick = () => {
    router.push(TEACHER_ROUTES.COURSES.STUDENTS(courseId) as Route)
  }

  const handleGradebookClick = () => {
    router.push(TEACHER_ROUTES.COURSES.GRADEBOOK(courseId) as Route)
  }
  const handleAssignmentClick = () => {
    if (selectedLesson) {
      console.log("selectedLessonid", selectedLesson.assignmentId ?? "")
      console.log("selectedLesson", selectedLesson)
      router.push(TEACHER_ROUTES.ASSIGNMENT.VIEW(selectedLesson.assignmentId ?? "") as Route)
    }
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
                onRefetch={refetch}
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
        infoSlot={<CourseOverview course={courseData} />}
      />
    </div>
  )
}
