"use client"

import { StudentRow } from "@/app/(dashboard)/components/students/StudentRow"

import type { StudentListResult } from "@/students/students.schemas"

interface StudentTableProps {
  students: StudentListResult[]
  isEmpty: boolean
  isNotFound: boolean
  searchTerm: string
}

export const StudentTable = ({ students, isEmpty, isNotFound, searchTerm }: StudentTableProps) => {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
      <div className="w-full overflow-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-card border-b border-border">
            <tr>
              <th className="h-14 px-6 font-semibold text-muted-foreground w-[30%]">Sinh viên</th>
              <th className="h-14 px-6 font-semibold text-muted-foreground w-[20%]">
                Ngày đăng ký
              </th>
              <th className="h-14 px-6 font-semibold text-muted-foreground w-[25%]">
                Tiến độ tổng thể
              </th>
              <th className="h-14 px-6 font-semibold text-muted-foreground w-[15%]">
                Hoạt động gần đây
              </th>
              <th className="h-14 px-6 font-semibold text-muted-foreground text-right w-[10%]">
                Thao tác
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {isEmpty && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-muted-foreground">
                  Chưa có sinh viên nào đăng ký khóa học của bạn.
                </td>
              </tr>
            )}

            {!isEmpty && isNotFound && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-muted-foreground">
                  Không tìm thấy kết quả cho &quot;{searchTerm}&quot;.
                </td>
              </tr>
            )}

            {students.map((student) => (
              <StudentRow key={student.id} student={student} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
