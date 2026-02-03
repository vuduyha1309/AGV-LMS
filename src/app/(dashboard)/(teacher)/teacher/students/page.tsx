"use client"

import { AddStudentModal } from "@/app/(dashboard)/components/students/AddStudentModal"
import { StudentTable } from "@/app/(dashboard)/components/students/StudentTable"
import { StudentToolbar } from "@/app/(dashboard)/components/students/StudentToolbar"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { STUDENT_PAGE, STUDENT_TABS } from "@/lib/constants/student.constants"
import { useStudentList } from "@/lib/hooks/student/useStudentList"
import { useCallback } from "react"

const StudentListView = () => {
  const {
    students,
    searchTerm,
    setSearchTerm,
    currentTab,
    setCurrentTab,
    currentPage,
    setCurrentPage,
    totalPages,
    totalCount,
    isNotFound,
    isEmpty,
    refetch,
    isLoading,
  } = useStudentList()

  const handleRefreshData = useCallback(async () => {
    await refetch()
  }, [refetch])

  return (
    <div className="px-4 lg:px-6 space-y-6">
      <PageHeader title={STUDENT_PAGE.TITLE} description={STUDENT_PAGE.DESCRIPTION} />

      {isLoading ? (
        <DashboardLoading
          showLogo={false}
          message="Đang tải danh sách học viên..."
          className="min-h-[50vh] border border-dashed border-border/50 rounded-[22px]"
        />
      ) : (
        <>
          <div className="min-w-0">
            <StudentToolbar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              currentTab={currentTab}
              onTabChange={setCurrentTab}
              action={
                currentTab === STUDENT_TABS.ALL ? (
                  <AddStudentModal onSuccess={handleRefreshData} />
                ) : null
              }
            />
          </div>

          <div className="min-w-0">
            <StudentTable
              students={students}
              isEmpty={isEmpty}
              isNotFound={isNotFound}
              searchTerm={searchTerm}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalCount={totalCount}
              currentTab={currentTab}
            />
          </div>
        </>
      )}
    </div>
  )
}

export default function StudentsPage() {
  return <StudentListView />
}
