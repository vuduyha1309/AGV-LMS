"use client"

import { EditCourse } from "@/app/(dashboard)/components/edit-course/EditCourse"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { useParams } from "next/navigation"
import { Suspense } from "react"

export default function EditCoursePage() {
  const params = useParams()
  const courseId = params.courseId as string

  return (
    <Suspense fallback={<DashboardLoading />}>
      <EditCourse.Provider courseId={courseId}>
        <EditCourse.Main>
          <EditCourse.Form>
            <EditCourse.Header />
            <EditCourse.Tabs />
          </EditCourse.Form>
        </EditCourse.Main>
      </EditCourse.Provider>
    </Suspense>
  )
}
