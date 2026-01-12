"use client"

import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { TextLessonContent } from "@/app/(dashboard)/components/lesson-viewer/TextLessonContent"
import { VideoLessonContent } from "@/app/(dashboard)/components/lesson-viewer/VideoLessonContent"
import { useLessonViewer } from "@/app/hooks"
import { CourseDetailData, LessonDetail } from "@/lib/types/course"
import { LessonType } from "@prisma/client"

interface LessonViewerLayoutProps {
  lessonId: string
  course: CourseDetailData | null
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onClose: () => void
  onViewDiscussion: () => void
  onNavigateToLesson: (lessonId: string) => void
}

export function LessonViewerLayout({
  lessonId,
  course,
  setSelectedLesson,
  onClose,
  onViewDiscussion,
  onNavigateToLesson,
}: LessonViewerLayoutProps) {
  const {
    isSidebarOpen,
    isCompleting,
    currentLesson,
    currentIndex,
    totalLessons,
    hasPrevious,
    hasNext,
    handlePrevious,
    handleNext,
    handleSelectLesson,
    handleComplete,
    toggleSidebar,
  } = useLessonViewer({
    course,
    lessonId,
    setSelectedLesson,
    onNavigateToLesson,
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
        completionPercent={course.enrollment?.progress ?? 0}
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        onClose={onClose}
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
              onViewDiscussion={onViewDiscussion}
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
  onViewDiscussion,
}: {
  lesson: LessonDetail
  lessonIndex: number
  totalLessons: number
  onComplete: () => void
  isCompleting: boolean
  onViewDiscussion: () => void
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
          onViewDiscussion={onViewDiscussion}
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
          onViewDiscussion={onViewDiscussion}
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
          onViewDiscussion={onViewDiscussion}
        />
      )
  }
}
