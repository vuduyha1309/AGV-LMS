"use client"

import { PaginationControls } from "@/app/(dashboard)/components/assignment/detail//PaginationControls"
import { StudentSubmissionRow } from "@/app/(dashboard)/components/assignment/detail/StudentSubmissionRow"
import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { EmptyState } from "@/components/shared/empty-state"
import { DashboardLoading } from "@/components/shared/loading/DashboardLoading"
import { ASSIGNMENT_PAGINATION, TEACHER_ROUTES } from "@/lib/constants"
import { usePagination } from "@/lib/hooks/usePagination"
import { Route } from "next"
import { useRouter } from "next/navigation"

type StudentSubmissionsTableProps = {
  submissions: AssignmentDetail["submissions"]
  assignmentId: string
  loading?: boolean
}

export function StudentSubmissionsTable({
  submissions,
  assignmentId,
  loading = false,
}: StudentSubmissionsTableProps) {
  const router = useRouter()
  const {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage,
    goToPreviousPage,
    goToNextPage,
    canGoToPreviousPage,
    canGoToNextPage,
  } = usePagination({
    items: submissions,
    itemsPerPage: ASSIGNMENT_PAGINATION.SUBMISSIONS_PER_PAGE,
  })

  const handleGradeClick = (submissionId: string) => {
    router.push(TEACHER_ROUTES.ASSIGNMENT.SUBMISSION.GRADE(assignmentId, submissionId) as Route)
  }

  if (loading) {
    return <DashboardLoading />
  }

  if (submissions.length === 0) {
    return <EmptyState variant="assignment" title="Chưa có bài nộp" size="sm" />
  }

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider px-4">
        BÀI NỘP CỦA HỌC SINH ({submissions.length})
      </h3>

      <div className="border border-border rounded-lg py-6">
        <div className="space-y-0">
          <div
            className="grid gap-0 border-b border-border py-3 sticky top-0 bg-background px-4"
            style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
          >
            <div className="col-span-3 text-left text-sm font-medium text-foreground">Học sinh</div>
            <div className="col-span-3 text-left text-sm font-medium text-foreground">Nộp lúc</div>
            <div className="col-span-2 text-left text-sm font-medium text-foreground">
              Trạng thái
            </div>
            <div className="col-span-2 text-left text-sm font-medium text-foreground">Điểm</div>
            <div className="col-span-2 text-right text-sm font-medium text-foreground">
              Hành động
            </div>
          </div>

          {paginatedItems.map((submission) => (
            <StudentSubmissionRow
              key={submission.id}
              submission={submission}
              assignmentId={assignmentId}
              onGradeClick={handleGradeClick}
            />
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          canGoToPreviousPage={canGoToPreviousPage}
          canGoToNextPage={canGoToNextPage}
          onGoToPage={goToPage}
          onPreviousPage={goToPreviousPage}
          onNextPage={goToNextPage}
        />
      )}
    </div>
  )
}
