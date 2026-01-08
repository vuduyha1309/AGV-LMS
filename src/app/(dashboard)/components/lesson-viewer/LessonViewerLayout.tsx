"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { TextLessonContent } from "@/app/(dashboard)/components/lesson-viewer/TextLessonContent"
import { VideoLessonContent } from "@/app/(dashboard)/components/lesson-viewer/VideoLessonContent"
import { LessonDetail } from "@/app/(dashboard)/data/schema"
import { useLessonViewer } from "@/app/hooks"
import { LessonType } from "@prisma/client"

interface LessonViewerLayoutProps {
  lessonId: string
}

export function LessonViewerLayout({ lessonId }: LessonViewerLayoutProps) {
  const { course, courseId, setSelectedLesson } = useCourseDetailContext()

  const {
    isSidebarOpen,
    isCompleting,
    currentLesson,
    currentIndex,
    totalLessons,
    completionPercent,
    hasPrevious,
    hasNext,
    handlePrevious,
    handleNext,
    handleSelectLesson,
    handleComplete,
    toggleSidebar,
  } = useLessonViewer({
    course,
    courseId,
    lessonId,
    setSelectedLesson,
  })

  if (!course || !currentLesson) {
    return (
      <div className="fixed inset-0 bg-background z-[100] flex items-center justify-center">
        <p className="text-muted-foreground">Đang tải...</p>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-background z-[100] flex flex-col overflow-hidden font-sans">
      {/* Header */}
      <LessonViewerHeader
        courseTitle={course.title}
        completionPercent={completionPercent}
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Content */}
        <main className="flex-1 flex flex-col bg-muted/30 relative overflow-hidden">
          <div className="flex-1 overflow-y-auto">
            <LessonContent
              lesson={currentLesson}
              lessonIndex={currentIndex + 1}
              totalLessons={totalLessons}
              onComplete={handleComplete}
              isCompleting={isCompleting}
            />
          </div>

          {/* Footer */}
          <LessonViewerFooter
            onPrevious={handlePrevious}
            onNext={handleNext}
            hasPrevious={hasPrevious}
            hasNext={hasNext}
          />
        </main>

        {/* Sidebar */}
        {isSidebarOpen && (
          <LessonViewerSidebar
            courseId={courseId}
            modules={course.modules}
            currentLessonId={lessonId}
            onSelectLesson={handleSelectLesson}
          />
        )}
      </div>
    </div>
  )
}

// Content Renderer
function LessonContent({
  lesson,
  lessonIndex,
  totalLessons,
  onComplete,
  isCompleting,
}: {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onComplete: () => void
  isCompleting: boolean
}) {
  switch (lesson.type) {
    case LessonType.VIDEO:
      return (
        <VideoLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
        />
      )
    case LessonType.TEXT:
      return (
        <TextLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
        />
      )
    default:
      return (
        <VideoLessonContent
          lesson={lesson}
          lessonIndex={lessonIndex}
          totalLessons={totalLessons}
          onComplete={onComplete}
          isCompleting={isCompleting}
        />
      )
  }
}
