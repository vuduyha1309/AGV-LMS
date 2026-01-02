"use client"

import { useSession } from "@blitzjs/auth"
import { useQuery } from "@blitzjs/rpc"
import { useState } from "react"

import { AssignmentTable } from "@/app/(dashboard)/components/assignment/AssignmentTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/assignment/SearchFilterBar"
import { TabsBar } from "@/app/(dashboard)/components/assignment/TabsBar"
import getTeacherAssignments from "@/app/(dashboard)/queries/assigment/assignment.query"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { AssignmentType } from "@/lib/types/assignment"

export default function TeacherAssignmentPage() {
  const session = useSession()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState<AssignmentType | "all">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const [stats, { isLoading: loading }] = useQuery(
    getTeacherAssignments,
    { teacherId: session.userId || "", status: activeTab },
    { enabled: !!session.userId }
  )

  const filteredAssignments = (stats?.assignments || []).filter(
    (assignment) =>
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.courseName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
    } finally {
      setIsSubmitting(false)
    }
  }

  const tabs = [
    { id: "all", label: `Tất cả (${stats?.all || 0})` },
    { id: "PENDING", label: `Đang chờ (${stats?.pending || 0})` },
    { id: "UNDER_REVIEW", label: `Cần xem xét (${stats?.underReview || 0})` },
  ]

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Bài tập"
        description="Tạo, đánh giá và quản lý bài đánh giá của sinh viên"
        showBackButton={false}
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.PLUS,
            label: "Bài tập mới",
            onClick: handleSubmit,
            isLoading: isSubmitting,
            loadingText: "Đang xử lý...",
          },
        ]}
      />
      <div className="mx-6 space-y-6">
        <SearchFilterBar
          onSearch={(query) => setSearchQuery(query)}
          placeholder="Tìm kiếm theo tên bài tập hoặc khóa học..."
        />
        <TabsBar
          tabs={tabs}
          defaultTab="all"
          onTabChange={(tabId) => setActiveTab(tabId as AssignmentType | "all")}
        >
          <AssignmentTable assignments={filteredAssignments} loading={loading} />
        </TabsBar>
      </div>
    </div>
  )
}
