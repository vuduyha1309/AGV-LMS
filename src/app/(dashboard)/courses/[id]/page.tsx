"use client"

import PageHeader from "@/components/shared/PageHeader"
import TabsNav from "@/components/shared/TabsNav"
import { useRouter, useParams } from "next/navigation"
import type { Route } from "next"
import { useState } from "react"
import { useQuery } from "@blitzjs/rpc"
import { Users, ListChecks, Settings } from "lucide-react"
import { useCourseDetail } from "@/hooks/useCourseDetail"
import getCourseById from "@/app/(dashboard)/queries/getCourseById"
import LearningContent from "@/app/(dashboard)/components/course-detail/LearningContent"

interface TabItem {
  id: string
  label: string
}

const TABS: TabItem[] = [
  { id: "basic", label: "Nội dung" },
  { id: "program", label: "Thảo luận Q&A" },
  { id: "settings", label: "Tổng quan" },
]

export default function CourseDetailPage() {
  const router = useRouter()
  const params = useParams()
  const [activeTab, setActiveTab] = useState("basic")

  const courseId = Array.isArray(params.id) ? params.id[0] : params.id || ""

  const [rawData, { isLoading: loading, error }] = useQuery(
    getCourseById,
    courseId ? { id: courseId as string } : { id: "" },
    { enabled: !!courseId }
  )

  const { course, currentLesson, setCurrentLesson } = useCourseDetail(rawData)

  const handleBack = () => {
    router.back()
  }

  if (loading) return <div className="p-6">Loading...</div>
  if (error) return <div className="p-6 text-red-600">Error: {error?.toString()}</div>
  if (!course || !currentLesson) return <div className="p-6">No course found</div>

  return (
    <div>
      <PageHeader
        title={course.title}
        onBack={handleBack}
        breadcrumbs={[
          { label: "Dashboard", href: "/" },
          { label: "Courses", href: "/courses" },
          { label: course.title },
        ]}
        rightButtons={[
          { label: "Sinh viên", icon: <Users size={18} /> },
          { label: "Số điểm", icon: <ListChecks size={18} /> },
          { label: "Chính sửa", icon: <Settings size={18} /> },
        ]}
      />

      <div className="px-6">
        <TabsNav tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "basic" && (
          <div className="py-6">
            <LearningContent
              currentLesson={currentLesson}
              modules={course.modules}
              onLessonClick={(lesson) => setCurrentLesson(lesson)}
              onPlay={() => undefined}
              onHelpClick={() => {
                if (courseId && typeof courseId === "string") {
                  const href = `/courses/${courseId}/qa` as Route
                  router.push(href)
                }
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
