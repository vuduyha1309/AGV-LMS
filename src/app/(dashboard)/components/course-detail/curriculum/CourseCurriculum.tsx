"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { ModuleDetail } from "@/app/(dashboard)/data/schema"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { COURSE_DETAIL_LABELS, LESSON_TYPE_OPTIONS } from "@/lib/constants"
import { formatDurationText } from "@/lib/helpers/format-times"
import { cn } from "@/lib/utils"
import { Lesson, LessonType } from "@prisma/client"
import { FileText, PlayCircle } from "lucide-react"

function getLessonIcon(type: LessonType) {
  if (type === LessonType.VIDEO) {
    return PlayCircle
  }
  return FileText
}

interface CourseCurriculumProps {
  modules: ModuleDetail[]
}

export function CourseCurriculum({ modules }: CourseCurriculumProps) {
  const { selectedLesson, setSelectedLesson } = useCourseDetailContext()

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
                {module.lessons.map((lesson) => {
                  const isSelected = selectedLesson?.id === lesson.id
                  const LessonIcon = getLessonIcon(lesson.type)
                  const duration = lesson.duration
                    ? formatDurationText(lesson.duration)
                    : LESSON_TYPE_OPTIONS[lesson.type].label

                  return (
                    <div
                      key={lesson.id}
                      className={cn(
                        "flex items-center gap-4 px-5 py-4 cursor-pointer group transition-all relative",
                        isSelected ? "bg-primary/5 text-primary" : "hover:bg-ring/5"
                      )}
                      onClick={() => setSelectedLesson(lesson as Lesson)}
                    >
                      {/* Active indicator */}
                      {isSelected && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                      )}

                      {/* Icon */}
                      <div
                        className={cn(
                          isSelected ? "text-primary" : "text-ring group-hover:text-foreground"
                        )}
                      >
                        <LessonIcon className="h-4 w-4" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "text-xs font-bold truncate",
                            isSelected ? "text-primary" : "text-muted-foreground"
                          )}
                        >
                          {lesson.title}
                        </p>
                        <p className="text-[10px] text-ring mt-1 uppercase font-semibold">
                          {duration}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
