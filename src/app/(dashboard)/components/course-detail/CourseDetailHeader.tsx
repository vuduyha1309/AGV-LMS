"use client"

import { Button } from "@/app/components/ui/button"
import { COURSE_DETAIL_ACTIONS, COURSE_STATUS_ACTIONS } from "@/lib/constants"
import { CourseStatus } from "@prisma/client"
import { ChevronLeft } from "lucide-react"
import { useRouter } from "next/navigation"

interface CourseDetailHeaderProps {
  title: string
  status: CourseStatus
  onStudentsClick?: () => void
  onGradebookClick?: () => void
  onEditClick?: () => void
}

export function CourseDetailHeader({
  title,
  status,
  onStudentsClick,
  onGradebookClick,
  onEditClick,
}: CourseDetailHeaderProps) {
  const router = useRouter()
  const actionVisibility = COURSE_STATUS_ACTIONS[status]

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="bg-transparent rounded-full"
          onClick={() => router.back()}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      </div>
      <div className="flex items-center gap-2">
        {actionVisibility.showStudents && (
          <Button variant="secondary" size="sm" onClick={onStudentsClick}>
            <COURSE_DETAIL_ACTIONS.STUDENTS.icon className="h-4 w-4 mr-2" />
            {COURSE_DETAIL_ACTIONS.STUDENTS.label}
          </Button>
        )}
        {actionVisibility.showGradebook && (
          <Button variant="secondary" size="sm" onClick={onGradebookClick}>
            <COURSE_DETAIL_ACTIONS.GRADEBOOK.icon className="h-4 w-4 mr-2" />
            {COURSE_DETAIL_ACTIONS.GRADEBOOK.label}
          </Button>
        )}
        {actionVisibility.showEdit && (
          <Button variant="secondary" size="sm" onClick={onEditClick}>
            <COURSE_DETAIL_ACTIONS.EDIT.icon className="h-4 w-4 mr-2" />
            {COURSE_DETAIL_ACTIONS.EDIT.label}
          </Button>
        )}
      </div>
    </div>
  )
}
