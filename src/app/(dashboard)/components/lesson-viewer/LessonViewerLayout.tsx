import { useLessonViewerContext } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"
import { LessonViewer } from "@/app/(dashboard)/components/lesson-viewer/LessonViewer"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { CourseDetailData, LessonDetail } from "@/lib/types/course.types"
import { SubmissionStatus } from "@prisma/client"

interface LessonViewerLayoutProps {
  lessonId: string
  course: CourseDetailData | null
  isLoading?: boolean
  setSelectedLesson: (lesson: LessonDetail | null) => void
  onClose: () => void
  onViewDiscussion: () => void
  onNavigateToLesson: (lessonId: string) => void
  onStartAssignment?: (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null,
    lessonId?: string
  ) => void
  onMarkComplete?: (lessonId: string) => void
}

function LessonViewerLayoutContent() {
  const { isSidebarOpen } = useLessonViewerContext()

  return (
    <div className="fixed inset-0 bg-background z-[100] flex flex-col overflow-hidden font-sans">
      <LessonViewer.Header />

      <div className="flex-1 flex overflow-hidden">
        <LessonViewer.Main />

        {isSidebarOpen && <LessonViewer.Sidebar />}
      </div>
    </div>
  )
}

export function LessonViewerLayout(props: LessonViewerLayoutProps) {
  if (!props.course || props.isLoading) {
    return <DashboardLoading />
  }

  return (
    <LessonViewer.Root {...props}>
      <LessonViewerLayoutContent />
    </LessonViewer.Root>
  )
}
