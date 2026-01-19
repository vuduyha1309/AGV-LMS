"use client"

import { AddStudentModal } from "@/app/(dashboard)/components/students/AddStudentModal"
import { StudentTable } from "@/app/(dashboard)/components/students/StudentTable"
import { StudentToolbar } from "@/app/(dashboard)/components/students/StudentToolbar"
import { useStudentList } from "@/app/hooks/student/useStudentList"
import { Suspense, useCallback } from "react"

const PAGE_TITLE = "Quản lý Sinh viên"
const PAGE_DESCRIPTION = "Danh sách sinh viên và trạng thái hoạt động."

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
    <div className="space-y-8 font-sans p-6 max-w-[1400px] w-full">
      <div className="flex flex-col gap-1">
        <h2 className="text-[30px] font-bold tracking-tight text-foreground leading-9">
          {PAGE_TITLE}
        </h2>
        <p className="text-base text-muted-foreground">{PAGE_DESCRIPTION}</p>
      </div>

      <StudentToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        action={currentTab === "ALL" ? <AddStudentModal onSuccess={handleRefreshData} /> : null}
      />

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
  )
}

export default function StudentsPage() {
  return (
    <Suspense fallback={<div>Đang tải dữ liệu...</div>}>
      <StudentListView />
    </Suspense>
  )
}
