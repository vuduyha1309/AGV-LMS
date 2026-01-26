"use client"

import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Button } from "@/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { useLessonViewer } from "@/lib/hooks"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { ChevronUp } from "lucide-react"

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
    toggleFooter,
    isFooterVisible,
    bottomRef,
    isAtBottom,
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
            {/* Scroll bottom anchor */}
            <div ref={bottomRef} className="h-10 w-full" />
          </div>

          {/* Footer */}
          {isFooterVisible ? (
            <LessonViewerFooter
              onPrevious={handlePrevious}
              onNext={handleNext}
              hasPrevious={hasPrevious}
              hasNext={hasNext}
              onToggleCollapse={toggleFooter}
            />
          ) : (
            <div
              className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
                isAtBottom
                  ? "opacity-100 translate-y-0 shadow-2xl"
                  : "opacity-0 translate-y-10 pointer-events-none"
              }`}
            >
              <Button
                className="flex items-center gap-2 rounded-full text-[10px] "
                onClick={toggleFooter}
              >
                <ChevronUp className="h-4 w-4" />
                {LESSON_VIEWER_LABELS.FOOTER.EXPAND}
              </Button>
            </div>
          )}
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
