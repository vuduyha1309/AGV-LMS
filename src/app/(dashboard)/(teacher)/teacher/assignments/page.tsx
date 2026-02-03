"use client"

import { useRouter } from "next/navigation"

import { AssignmentTable } from "@/app/(dashboard)/components/assignment/list/AssignmentTable"
import { SearchFilterBar } from "@/app/(dashboard)/components/assignment/list/SearchFilterBar"
import { TabsBar } from "@/app/(dashboard)/components/assignment/list/TabsBar"
import logCreateAssignmentMutation from "@/app/(dashboard)/data/mutations/assignment/log-create-assignment.mutation"
import { AuthErrorBoundary } from "@/components/shared/error/AuthErrorBoundary"
import { FormHeaderBase } from "@/components/shared/header/FormHeaderBase"
import { ASSIGNMENT_PAGE_ICONS, STUDENT_ROUTES, TEACHER_ROUTES } from "@/lib/constants"
import { useAssignment } from "@/lib/hooks"
import { AssignmentStatusType } from "@/types"
import { useMutation } from "@blitzjs/rpc"
import { Route } from "next"

export default function TeacherAssignmentPage() {
  const router = useRouter()
  const [logCreateAssignment] = useMutation(logCreateAssignmentMutation)

  const { setActiveTab, setSearchQuery, filteredAssignments, loading, tabs, error } =
    useAssignment()

  if (error) {
    return <AuthErrorBoundary error={error} redirectPath={STUDENT_ROUTES.DASHBOARD as Route} />
  }

  const handleSubmit = async () => {
    await logCreateAssignment()
    router.push(TEACHER_ROUTES.ASSIGNMENT.CREATE as Route)
  }

  return (
    <div className="space-y-6">
      <FormHeaderBase
        title="Bài tập"
        description="Tạo, đánh giá và quản lý bài đánh giá của sinh viên"
        showBackButton={false}
        searchComponent={
          <SearchFilterBar
            onSearch={(query) => setSearchQuery(query)}
            placeholder="Tìm kiếm theo tên bài tập hoặc khóa học..."
          />
        }
        actions={[
          {
            icon: ASSIGNMENT_PAGE_ICONS.PLUS,
            label: "Bài tập mới",
            onClick: handleSubmit,
          },
        ]}
      />
      <div className="mx-6 space-y-6">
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
