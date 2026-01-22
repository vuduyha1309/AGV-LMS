"use client"

import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { DashboardLoading } from "@/app/components/shared/loading/DashboardLoading"
import { useLessonViewer } from "@/app/hooks"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"

interface LessonViewerLayoutProps {
  lessonId: string
  course: CourseDetailData | null
  isLoading?: boolean
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onClose: () => void
  onViewDiscussion: () => void
  onNavigateToLesson: (lessonId: string) => void
  onStartAssignment?: (assignmentId: string) => void
  onMarkComplete?: (lessonId: string) => void
}

export function LessonViewerLayout({
  lessonId,
  course,
  isLoading,
  setSelectedLesson,
  onClose,
  onViewDiscussion,
  onNavigateToLesson,
  onStartAssignment,
  onMarkComplete,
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
    onMarkComplete,
  })

  const handleStartAssignment = () => {
    if (currentLesson && onStartAssignment) {
      onStartAssignment(currentLesson.assignmentId ?? "")
    }
  }

  if (!course || !currentLesson || isLoading) {
    return <DashboardLoading />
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
              onStartAssignment={handleStartAssignment}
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
