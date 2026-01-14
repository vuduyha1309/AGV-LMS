"use client"

import { LessonItem } from "@/app/(dashboard)/components/course-detail/curriculum/LessonItem"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { COURSE_DETAIL_LABELS } from "@/lib/constants"
import { LessonDetail, ModuleDetail } from "@/lib/types/course.types"

interface CourseCurriculumProps {
  modules: ModuleDetail[]
  selectedLesson: LessonDetail | null
  onLessonSelect: (lesson: LessonDetail) => void
}

export function CourseCurriculum({
  modules,
  selectedLesson,
  onLessonSelect,
}: CourseCurriculumProps) {
  return (
    <Card className="ring-foreground/10 bg-card text-card-foreground gap-6 rounded-2xl py-6 text-sm ring-1 flex flex-col shadow-sm">
      <CardHeader className="gap-2 rounded-t-xl px-6 pb-4 border-b">
        <CardTitle className="font-medium text-lg">
          {COURSE_DETAIL_LABELS.CURRICULUM_TITLE}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y ">
          {modules.map((module, moduleIndex) => (
            <div key={module.id} className="p-0">
              {/* Module Header */}
              <div className="bg-ring/5 px-5 py-3 font-bold text-[10px] uppercase text-ring tracking-widest border-b border-ring/10">
                {COURSE_DETAIL_LABELS.MODULE_PREFIX} {moduleIndex + 1}: {module.title.toUpperCase()}
              </div>

              {/* Lessons */}
              <div className="py-1">
                {module.lessons.map((lesson) => (
                  <LessonItem
                    key={lesson.id}
                    lesson={lesson}
                    isSelected={selectedLesson?.id === lesson.id}
                    onClick={onLessonSelect}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
