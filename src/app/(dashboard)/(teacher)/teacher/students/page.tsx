"use client"

import { AddStudentModal } from "@/app/(dashboard)/components/students/AddStudentModal"
import { StudentTable } from "@/app/(dashboard)/components/students/StudentTable"
import { StudentToolbar } from "@/app/(dashboard)/components/students/StudentToolbar"
import { PageHeader } from "@/components/shared/component/PageHeader"
import { Input } from "@/components/ui/input"
import { STUDENT_PAGE, STUDENT_TABS } from "@/lib/constants/student.constants"
import { useStudentList } from "@/lib/hooks/student/useStudentList"
import { Search } from "lucide-react"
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
  } = useStudentList()

  const handleRefreshData = useCallback(async () => {
    await refetch()
  }, [refetch])

  return (
    <div className="px-4 lg:px-6 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <PageHeader title={STUDENT_PAGE.TITLE} description={STUDENT_PAGE.DESCRIPTION} />

        <div className="relative w-full md:w-[300px] h-10 mb-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Tìm kiếm theo tên, email..."
            className="pl-10 h-10 w-full rounded-md border border-input bg-background text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="min-w-0">
        <StudentToolbar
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
    </div>
  )
}

export default function StudentsPage() {
  return <StudentListView />
}
