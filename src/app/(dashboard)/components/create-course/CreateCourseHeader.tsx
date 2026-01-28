import { AutoSaveIndicator } from "@/app/(dashboard)/components/course-form/AutoSaveIndicator"
import { useCreateCourseData } from "@/app/(dashboard)/components/create-course/context/create-course.context"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { CREATE_COURSE_CONSTANTS } from "@/lib/constants/create-course.constants"
import { Save } from "lucide-react"

export function CreateCourseHeader() {
  const { isSubmitting, isDraftReady, saveStatus, lastSavedAt } = useCreateCourseData()

  return (
    <PageHeader
      title={CREATE_COURSE_CONSTANTS.HEADER.TITLE}
      description={CREATE_COURSE_CONSTANTS.HEADER.DESCRIPTION}
      showBackButton
      rightContent={<AutoSaveIndicator status={saveStatus} lastSavedAt={lastSavedAt} />}
      primaryAction={{
        label: isSubmitting
          ? CREATE_COURSE_CONSTANTS.HEADER.BUTTON_LABEL_SUBMITTING
          : CREATE_COURSE_CONSTANTS.HEADER.BUTTON_LABEL_DEFAULT,
        icon: <Save className="h-4 w-4 mr-2" />,
        type: "submit",
        disabled: isSubmitting || !isDraftReady,
      }}
    />
  )
}
