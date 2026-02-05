"use client"

import { StudentRow } from "@/app/(dashboard)/components/students/StudentRow"
import type { StudentListResult } from "@/app/(dashboard)/data/schema/students.schemas"
import { EmptyState } from "@/components/shared/empty-state"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface StudentTableProps {
  students: StudentListResult[]
  isEmpty: boolean
  isNotFound: boolean
  searchTerm: string
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  totalCount: number
  currentTab: "MINE" | "ALL"
}

export const StudentTable = ({
  students,
  isEmpty,
  isNotFound,
  searchTerm,
  currentPage,
  totalPages,
  onPageChange,
  totalCount,
  currentTab,
}: StudentTableProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left text-sm">
            <thead className="bg-card border-b border-border">
              <tr>
                <th className="h-14 px-6 font-semibold text-muted-foreground w-[30%]">Sinh viên</th>
                <th className="h-14 px-6 font-semibold text-muted-foreground w-[20%]">
                  Ngày tham gia
                </th>
                {currentTab === "MINE" && (
                  <th className="h-14 px-6 font-semibold text-muted-foreground w-[25%]">
                    Tiến độ tổng thể
                  </th>
                )}

                <th className="h-14 px-6 font-semibold text-muted-foreground w-[15%]">
                  {currentTab === "MINE" ? "Hoạt động gần đây" : "Trạng thái"}
                </th>

                <th className="h-14 px-6 font-semibold text-muted-foreground text-right w-[10%]">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isEmpty && !isNotFound && (
                <tr>
                  <td colSpan={5}>
                    <EmptyState variant="enrollment" title="Chưa có sinh viên nào." size="sm" />
                  </td>
                </tr>
              )}
              {!isEmpty && isNotFound && (
                <tr>
                  <td colSpan={5}>
                    <EmptyState
                      variant="search"
                      title={`Không tìm thấy kết quả cho "${searchTerm}".`}
                      size="sm"
                    />
                  </td>
                </tr>
              )}

              {students.map((student) => (
                <StudentRow key={student.id} student={student} currentTab={currentTab} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {!isEmpty && !isNotFound && totalCount > 0 && (
        <div className="flex items-center justify-between px-2 py-2">
          <p className="text-sm text-muted-foreground">
            Hiển thị {students.length} trên tổng số {totalCount} kết quả
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onPageChange(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium">
              Trang {currentPage + 1} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => onPageChange(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage >= totalPages - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
