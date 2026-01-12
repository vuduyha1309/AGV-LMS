"use client"

import { useSession } from "@blitzjs/auth"

import { SearchFilterBar } from "@/app/(dashboard)/components/assignment/list/SearchFilterBar"
import { StudentAssignmentTable } from "@/app/(dashboard)/components/assignment/list/StudentAssignmentTable"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list/TabsBar"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useStudentAssignments } from "@/app/hooks"

export default function StudentAssignmentPage() {
  const session = useSession()

  const { setActiveTab, setSearchQuery, filteredAssignments, loading, tabs } =
    useStudentAssignments(session.userId || "")

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Bài tập"
        description="Xem và nộp bài tập trong các khóa học của bạn"
        showBackButton={false}
      />
      <div className="mx-6 space-y-6">
        <SearchFilterBar
          onSearch={(query) => setSearchQuery(query)}
          placeholder="Tìm kiếm theo tên bài tập hoặc khóa học..."
        />
        <TabsBar
          tabs={tabs}
          defaultTab="all"
          onTabChange={(tabId) =>
            setActiveTab(tabId as "PENDING" | "SUBMITTED" | "GRADED" | "LATE" | "all")
          }
        >
          <StudentAssignmentTable assignments={filteredAssignments} loading={loading} />
        </TabsBar>
      </div>
    </div>
  )
}
