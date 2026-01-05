"use client"

import { useSession } from "@blitzjs/auth"
import { useState } from "react"

import { AssignmentTable } from "@/app/(dashboard)/components/assignment-list/AssignmentTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/assignment-list/SearchFilterBar"
import { TabsBar } from "@/app/(dashboard)/components/assignment-list/TabsBar"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useAssignment } from "@/app/hooks/useAssignment"
import { ASSIGNMENT_PAGE_ICONS } from "@/lib/constants"
import { AssignmentStatusType } from "@/types"

export default function TeacherAssignmentPage() {
  const session = useSession()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { setActiveTab, setSearchQuery, filteredAssignments, loading, tabs } = useAssignment({
    teacherId: session.userId || "",
  })

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
    } finally {
      setIsSubmitting(false)
    }
  }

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
          onTabChange={(tabId) => setActiveTab(tabId as AssignmentStatusType | "all")}
        >
          <AssignmentTable assignments={filteredAssignments} loading={loading} />
        </TabsBar>
      </div>
    </div>
  )
}
