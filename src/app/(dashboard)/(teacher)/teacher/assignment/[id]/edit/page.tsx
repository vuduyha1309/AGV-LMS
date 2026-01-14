"use client"

import { AssignmentUpdateCard } from "@/app/(dashboard)/components/assignment/form-cards/AssignmentUpdateCard"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useUpdateAssignmentMutation } from "@/app/hooks/assignment/useUpdateAssignment"
import { FORM_HEADER_ICONS } from "@/lib/constants"
import { use } from "react"

interface EditAssignmentPageProps {
  params: Promise<{
    id: string
  }>
}

export default function EditAssignmentPage({ params }: EditAssignmentPageProps) {
  const { id: assignmentId } = use(params)
  const {
    assignmentData,
    isLoadingAssignment,
    courses,
    isLoadingCourses,
    formData,
    onTitleChange,
    onCourseChange,
    onDueDateChange,
    onInstructionsChange,
    handleSave,
  } = useUpdateAssignmentMutation(assignmentId)

  if (isLoadingAssignment || !assignmentData) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-4">
      <FormHeaderBase
        title="Edit Assignment"
        showBackButton={false}
        showBackButtonText={true}
        backButtonText="Back to assignments"
        backButtonIcon={FORM_HEADER_ICONS.CHEVRON_LEFT}
      />

      <div className="px-4 lg:px-6">
        <AssignmentUpdateCard
          courses={courses}
          isLoading={isLoadingCourses}
          title={formData.title}
          courseId={formData.courseId}
          dueDate={formData.dueDate}
          instructions={formData.instructions}
          onTitleChange={onTitleChange}
          onCourseChange={onCourseChange}
          onDueDateChange={onDueDateChange}
          onInstructionsChange={onInstructionsChange}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}
