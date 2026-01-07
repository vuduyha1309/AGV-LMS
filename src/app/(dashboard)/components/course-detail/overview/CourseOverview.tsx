"use client"

import { useCourseDetailContext } from "@/app/(dashboard)/components/course-detail/context/course-detail.context"
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card"
import { COURSE_OVERVIEW_LABELS } from "@/lib/constants"
import { formatDate } from "@/lib/helpers/format-date"

interface CourseInfoItemProps {
  label: string
  value: string
}

function CourseInfoItem({ label, value }: CourseInfoItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] font-bold text-ring uppercase tracking-widest">{label}</p>
      <p className="text-sm font-bold">{value}</p>
    </div>
  )
}

export function CourseOverview() {
  const { course } = useCourseDetailContext()

  if (!course) return null

  const totalLessons = course.modules.reduce((acc, mod) => acc + mod.lessons.length, 0)
  const enrolledCount = course._count?.enrollments ?? 0

  return (
    <div className="px-4 lg:px-6 space-y-8">
      <Card className="flex flex-col gap-6 py-6">
        <CardHeader className="gap-2 rounded-t-xl px-6">
          <CardTitle className="text-base font-medium">
            {COURSE_OVERVIEW_LABELS.CARD_TITLE}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-6 space-y-6">
          {/* Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <CourseInfoItem
              label={COURSE_OVERVIEW_LABELS.INSTRUCTOR}
              value={course.teacher.name ?? "Unknown"}
            />
            <CourseInfoItem label={COURSE_OVERVIEW_LABELS.LESSONS} value={String(totalLessons)} />
            <CourseInfoItem
              label={COURSE_OVERVIEW_LABELS.ENROLLED}
              value={`${enrolledCount} ${COURSE_OVERVIEW_LABELS.ENROLLED_SUFFIX}`}
            />
            <CourseInfoItem
              label={COURSE_OVERVIEW_LABELS.LAST_UPDATED}
              value={formatDate(course.updatedAt)}
            />
          </div>

          {/* About Section */}
          {course.description && (
            <div className="pt-6 border-t border-ring/10">
              <h4 className="text-sm font-bold mb-3">{COURSE_OVERVIEW_LABELS.ABOUT_COURSE}</h4>
              <p className="text-sm text-ring leading-relaxed">{course.description}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
