"use client"
import { CreateCourse } from "@/app/(dashboard)/components/create-course/CreateCourse"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { Suspense } from "react"

export default function CreateCoursePage() {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <CreateCourse.Provider>
        <CreateCourse.Main>
          <CreateCourse.Form>
            <CreateCourse.Header />
            <CreateCourse.Tabs />
          </CreateCourse.Form>
        </CreateCourse.Main>
      </CreateCourse.Provider>
    </Suspense>
  )
}
