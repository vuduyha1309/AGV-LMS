"use client"
import VideoPlayer from "@/app/(app)/courses/components/course-detail/VideoPlayer"
import LessonInfo from "@/app/(app)/courses/components/course-detail/LessonInfo"
import CourseProgram from "@/app/(app)/courses/components/course-detail/CourseProgram"
import HelpSection from "@/app/(app)/courses/components/course-detail/HelpSection"
import type { Lesson, Module } from "@/lib/types/course"

interface LearningContentProps {
  currentLesson: Lesson
  modules: Module[]
  onLessonClick?: (lesson: Lesson) => void
  onPlay?: () => void
  onHelpClick?: () => void
}

export default function LearningContent({
  currentLesson,
  modules,
  onLessonClick,
  onPlay,
  onHelpClick,
}: LearningContentProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      {/* Main Content - Left Side */}
      <div className="lg:col-span-2">
        <VideoPlayer lesson={currentLesson} onPlay={onPlay} />
        <LessonInfo lesson={currentLesson} />
      </div>

      {/* Sidebar - Right Side */}
      <div className="lg:col-span-1">
        <CourseProgram modules={modules} onLessonClick={onLessonClick} />
        <HelpSection onButtonClick={onHelpClick} />
      </div>
    </div>
  )
}
