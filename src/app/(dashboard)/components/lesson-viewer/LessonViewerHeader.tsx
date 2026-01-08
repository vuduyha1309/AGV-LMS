"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { Button } from "@/app/components/ui/button"
import { LESSON_VIEWER_LABELS } from "@/lib/constants"
import { List, X } from "lucide-react"

interface LessonViewerHeaderProps {
  courseTitle: string
  completionPercent: number
  onToggleSidebar: () => void
  isSidebarOpen: boolean
}

export function LessonViewerHeader({
  courseTitle,
  completionPercent,
  onToggleSidebar,
  isSidebarOpen,
}: LessonViewerHeaderProps) {
  const { viewCourseDetail } = useCourseDetailContext()

  return (
    <header className="h-14 border-b border-border px-4 flex items-center justify-between bg-foreground text-background shrink-0">
      {/* Left Section */}
      <div className="flex items-center gap-4 min-w-0">
        <Button
          variant="ghost"
          size="icon"
          className="p-1.5 hover:bg-background/10 rounded-lg transition-colors text-muted-foreground hover:text-background"
          onClick={viewCourseDetail}
        >
          <X className="h-5 w-5" />
        </Button>

        <div className="h-5 w-px bg-background/10 hidden sm:block" />

        <div className="min-w-0">
          <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">
            {LESSON_VIEWER_LABELS.HEADER.COURSE_CONTENT}
          </p>
          <h2 className="font-bold text-sm truncate">{courseTitle}</h2>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Progress */}
        <div className="hidden md:flex flex-col items-end gap-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
              {LESSON_VIEWER_LABELS.HEADER.COMPLETION}
            </span>
            <span className="text-[11px] font-black text-primary">{completionPercent}%</span>
          </div>
          <div className="h-1 w-32 bg-background/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-700"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>

        {/* Toggle Sidebar */}
        <Button
          variant="ghost"
          size="icon"
          className={`p-2 rounded-lg transition-colors ${
            isSidebarOpen
              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
              : "bg-background/10 text-background hover:bg-background/20"
          }`}
          onClick={onToggleSidebar}
        >
          <List className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
