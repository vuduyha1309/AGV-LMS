import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerMain } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerMain"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useLessonViewer } from "@/lib/hooks"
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

  if (!course || !currentLesson || isLoading) {
    return <DashboardLoading />
  }

  const handleStartAssignment = () => {
    if (onStartAssignment) {
      onStartAssignment(currentLesson.assignmentId ?? "")
    }
  }

  return (
    <div className="fixed inset-0 bg-background z-[100] flex flex-col overflow-hidden font-sans">
      <LessonViewerHeader
        courseTitle={course.title}
        completionPercent={course.enrollment?.progress ?? 0}
        onToggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        onClose={onClose}
      />

      <div className="flex-1 flex overflow-hidden">
        <LessonViewerMain
          currentLesson={currentLesson}
          currentIndex={currentIndex}
          totalLessons={totalLessons}
          isCompleting={isCompleting}
          isFooterVisible={isFooterVisible}
          isAtBottom={isAtBottom}
          hasPrevious={hasPrevious}
          hasNext={hasNext}
          bottomRef={bottomRef}
          onComplete={handleComplete}
          onViewDiscussion={onViewDiscussion}
          onStartAssignment={handleStartAssignment}
          onPrevious={handlePrevious}
          onNext={handleNext}
          onToggleFooter={toggleFooter}
        />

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
