"use client"

import { Suspense, useCallback } from "react"
import { useStudentList } from "@/app/hooks/student/useStudentList"
import { StudentToolbar } from "@/app/(dashboard)/components/students/StudentToolbar"
import { StudentTable } from "@/app/(dashboard)/components/students/StudentTable"
import { AddStudentModal } from "@/app/(dashboard)/components/students/AddStudentModal"

const PAGE_TITLE = "Sinh viên"
const PAGE_DESCRIPTION = "Quản lý sinh viên đã đăng ký và theo dõi tiến độ của họ."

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
      {/* Header */}
      <div className="flex flex-col gap-1">
        <h2 className="text-[30px] font-bold tracking-tight text-foreground leading-9">
          {PAGE_TITLE}
        </h2>
        <p className="text-base text-muted-foreground">{PAGE_DESCRIPTION}</p>
      </div>

      {/* Toolbar */}
      <StudentToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        action={<AddStudentModal onSuccess={handleRefreshData} />}
      />

      {/* Table */}
      <StudentTable
        students={students}
        isEmpty={isEmpty}
        isNotFound={isNotFound}
        searchTerm={searchTerm}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalCount={totalCount}
      />
    </div>
  )
}

export default function StudentsPage() {
  return (
    <Suspense fallback={<div>Đang tải danh sách...</div>}>
      <StudentListView />
    </Suspense>
  )
}
