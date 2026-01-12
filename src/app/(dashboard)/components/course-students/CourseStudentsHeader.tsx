"use client"

import { Button } from "@/app/components/ui/button"
import { COURSE_STUDENTS_ICONS, COURSE_STUDENTS_LABELS } from "@/lib/constants"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface CourseStudentsHeaderProps {
  courseName: string
  studentCount: number
  onAddStudent?: () => void
}

export function CourseStudentsHeader({
  courseName,
  studentCount,
  onAddStudent,
}: CourseStudentsHeaderProps) {
  const router = useRouter()

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="bg-transparent rounded-full"
          onClick={() => router.back()}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-2xl font-bold tracking-tight">{COURSE_STUDENTS_LABELS.PAGE_TITLE}</h2>
          <p className="text-sm text-muted-foreground">
            {COURSE_STUDENTS_LABELS.PAGE_SUBTITLE_TEMPLATE(studentCount)}{" "}
            <span className="text-foreground font-semibold">{courseName}</span>
          </p>
        </div>
      </div>
      <Button size="sm" className="h-8 rounded-3xl" onClick={onAddStudent}>
        <COURSE_STUDENTS_ICONS.ADD_STUDENT className="h-4 w-4 mr-2" />
        {COURSE_STUDENTS_LABELS.ADD_STUDENT_BTN}
      </Button>
    </div>
  )
}
