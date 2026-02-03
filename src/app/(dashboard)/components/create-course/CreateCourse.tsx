"use client"

import { CreateCourseHeader } from "@/app/(dashboard)/components/create-course/CreateCourseHeader"
import { CreateCourseTabs } from "@/app/(dashboard)/components/create-course/CreateCourseTabs"
import {
  CreateCourseProvider,
  useCreateCourseActions,
  useCreateCourseData,
} from "@/app/(dashboard)/components/create-course/context/create-course.context"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Form } from "@/components/ui/form"
import { ReactNode } from "react"

// --- Sub-components ---

function Main({ children }: { children: ReactNode }) {
  const { isLoadingDraft, courseId } = useCreateCourseData()

  if (isLoadingDraft && !courseId) {
    return <DashboardLoading />
  }

  return <div className="space-y-8 px-4 lg:px-6 pb-20">{children}</div>
}

function CreateForm({ children }: { children: ReactNode }) {
  const { form } = useCreateCourseData()
  const { onSubmit } = useCreateCourseActions()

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

export const CreateCourse = {
  Provider: CreateCourseProvider,
  Form: CreateForm,
  Main,
  Header: CreateCourseHeader,
  Tabs: CreateCourseTabs,
}
