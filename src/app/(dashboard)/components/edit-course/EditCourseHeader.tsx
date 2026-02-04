"use client"

import { AutoSaveIndicator } from "@/app/(dashboard)/components/course-form/AutoSaveIndicator"
import { useEditCourseData } from "@/app/(dashboard)/components/edit-course/context/edit-course.context"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { COURSE_EDIT_LABELS } from "@/lib/constants"
import { useBreadcrumbLabel } from "@/lib/hooks/common"
import { Save } from "lucide-react"
import { useParams } from "next/navigation"

export function EditCourseHeader() {
  const { isSubmitting, courseName, saveStatus, lastSavedAt } = useEditCourseData()
  const { courseId } = useParams()

  useBreadcrumbLabel(courseId as string, courseName)

  return (
    <PageHeader
      title={COURSE_EDIT_LABELS.PAGE_TITLE}
      description={`${COURSE_EDIT_LABELS.ACTIVE_PROJECT} ${courseName}`}
      showBackButton
      rightContent={<AutoSaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />}
      primaryAction={{
        label: isSubmitting ? COURSE_EDIT_LABELS.SAVING_BUTTON : COURSE_EDIT_LABELS.PUBLISH_BUTTON,
        icon: <Save className="h-4 w-4 mr-2" />,
        type: "submit",
        disabled: isSubmitting,
      }}
    />
  )
}
