"use client"

import PageHeader from "@/components/shared/PageHeader"
import TabsNav from "@/components/shared/TabsNav"
import LearningContent from "@/app/(app)/courses/components/course-detail/LearningContent"
import { useRouter, useParams } from "next/navigation"
import type { Route } from "next"
import { useState, useEffect } from "react"
import { useQuery } from "@blitzjs/rpc"
import { Users, ListChecks, Settings } from "lucide-react"
import getCourseById from "@/app/(app)/courses/queries/getCourseById"
import type { Lesson, Module, Course } from "@/lib/types/course"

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
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null)

  const courseId = Array.isArray(params.id) ? params.id[0] : params.id || ""

  const [rawData, { isLoading: loading, error }] = useQuery(
    getCourseById,
    courseId ? { id: courseId as string } : { id: "" },
    { enabled: !!courseId }
  )

  useEffect(() => {
    if (!rawData) return

    const modules: Module[] = rawData.modules.map(
      (m: {
        id: string
        title: string
        position: number
        lessons: Array<{
          id: string
          title: string
          description: string | null
          type: "VIDEO" | "TEXT" | "QUIZ" | "ASSIGNMENT"
          position: number
          duration: number | null
          content: string | null
        }>
      }) => ({
        id: m.id,
        title: m.title,
        position: m.position,
        lessons: m.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          description: l.description ?? undefined,
          type: l.type,
          position: l.position,
          duration: l.duration ?? undefined,
          content: l.content ?? undefined,
        })),
      })
    )

    if (modules[0]?.lessons[0]) {
      setCurrentLesson(modules[0].lessons[0])
    }
  }, [rawData])

  const handleBack = () => {
    router.back()
  }

  if (loading) return <div className="p-6">Loading...</div>
  if (error) return <div className="p-6 text-red-600">Error: {error?.toString()}</div>
  if (!rawData || !currentLesson) return <div className="p-6">No course found</div>

  const course: Course = {
    id: rawData.id,
    title: rawData.title,
    description: rawData.description ?? undefined,
    modules: rawData.modules.map(
      (m: {
        id: string
        title: string
        position: number
        lessons: Array<{
          id: string
          title: string
          description: string | null
          type: "VIDEO" | "TEXT" | "QUIZ" | "ASSIGNMENT"
          position: number
          duration: number | null
          content: string | null
        }>
      }) => ({
        id: m.id,
        title: m.title,
        position: m.position,
        lessons: m.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          description: l.description ?? undefined,
          type: l.type,
          position: l.position,
          duration: l.duration ?? undefined,
          content: l.content ?? undefined,
        })),
      })
    ),
  }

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
