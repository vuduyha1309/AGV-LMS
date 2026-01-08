"use client"

import { Suspense, useCallback } from "react"
import { invalidateQuery } from "@blitzjs/rpc"
import { useStudentList } from "@/app/hooks/student/useStudentList"
import { StudentToolbar } from "@/app/(dashboard)/components/students/StudentToolbar"
import { StudentTable } from "@/app/(dashboard)/components/students/StudentTable"
import { AddStudentModal } from "@/app/(dashboard)/components/students/AddStudentModal"
import getStudents from "@/students/queries/get-students.query"

const PAGE_TITLE = "Sinh viên"
const PAGE_DESCRIPTION = "Quản lý sinh viên đã đăng ký và theo dõi tiến độ của họ."

const StudentListView = () => {
  const { students, searchTerm, setSearchTerm, isNotFound, isEmpty } = useStudentList()

  const handleRefreshData = useCallback(async () => {
    await invalidateQuery(getStudents)
  }, [])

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
        action={<AddStudentModal onSuccess={handleRefreshData} />}
      />

      {/* Table */}
      <StudentTable
        students={students}
        isEmpty={isEmpty}
        isNotFound={isNotFound}
        searchTerm={searchTerm}
      />
    </div>
  )
}

export default function StudentsPage() {
  return (
    <Suspense
      fallback={<div className="p-10 text-center text-muted-foreground">Đang tải dữ liệu...</div>}
    >
      <StudentListView />
    </Suspense>
  )
}
