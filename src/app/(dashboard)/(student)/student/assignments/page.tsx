"use client"

import { SearchFilterBar } from "@/app/(dashboard)/components/assignment/list/SearchFilterBar"
import { StudentAssignmentTable } from "@/app/(dashboard)/components/assignment/list/StudentAssignmentTable"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list/TabsBar"
import { FormHeaderBase } from "@/app/components/shared/header/FormHeaderBase"
import { useStudentAssignment } from "@/app/hooks"
import { SubmissionStatus } from "@prisma/client"

export default function StudentAssignmentPage() {
  const { setSearchQuery, setActiveStatus, filteredAssignments, loading, tabs } =
    useStudentAssignment()

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Bài tập"
        description="Theo dõi bài tập và hạn chót sắp tới của bạn"
        showBackButton={false}
      />
      <div className="mx-6 space-y-6">
        <SearchFilterBar
          onSearch={(query) => setSearchQuery(query)}
          placeholder="Tìm kiếm bài tập..."
        />
        <TabsBar
          tabs={tabs}
          defaultTab="all"
          onTabChange={(tabId) => setActiveStatus(tabId as "all" | SubmissionStatus)}
        >
          <StudentAssignmentTable assignments={filteredAssignments} loading={loading} />
        </TabsBar>
      </div>
    </div>
  )
}
