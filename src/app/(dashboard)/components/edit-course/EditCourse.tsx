"use client"

import { EditCourseHeader } from "@/app/(dashboard)/components/edit-course/EditCourseHeader"
import { EditCourseTabs } from "@/app/(dashboard)/components/edit-course/EditCourseTabs"
import {
  EditCourseProvider,
  useEditCourseActions,
  useEditCourseData,
} from "@/app/(dashboard)/components/edit-course/context/edit-course.context"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Form } from "@/components/ui/form"
import { ReactNode } from "react"

// --- Sub-components ---

function Main({ children }: { children: ReactNode }) {
  const { isLoading, isSubmitting } = useEditCourseData()

  if (isLoading || isSubmitting) {
    return <DashboardLoading />
  }

  return <div className="space-y-8 px-4 lg:px-6 pb-20">{children}</div>
}

function EditForm({ children }: { children: ReactNode }) {
  const { form } = useEditCourseData()
  const { onSubmit } = useEditCourseActions()

  return (
    <Form {...form}>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          onSubmit()
        }}
      >
        {children}
      </form>
    </Form>
  )
}

// --- Composite Export ---

export const EditCourse = {
  Provider: EditCourseProvider,
  Form: EditForm,
  Main,
  Header: EditCourseHeader,
  Tabs: EditCourseTabs,
}
