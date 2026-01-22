"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { SUBMISSION_STATUS, TEACHER_ROUTES } from "@/lib/constants"
import { formatDateWithTime } from "@/lib/helpers"
import type { SubmissionStatus } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"

type StudentSubmissionsTableProps = {
  submissions: AssignmentDetail["submissions"]
  assignmentId: string
  loading?: boolean
}

function getStatusColor(status: SubmissionStatus): string {
  const statusColorMap: Record<SubmissionStatus, string> = {
    NOT_ASSIGNED: "bg-gray-100 text-gray-700",
    NOT_SUBMITTED: "bg-yellow-100 text-yellow-700",
    SUBMITTED: "bg-blue-100 text-blue-700",
    GRADED: "bg-green-100 text-green-700",
    LATE: "bg-red-100 text-red-700",
  }
  return statusColorMap[status]
}

export function StudentSubmissionsTable({
  submissions,
  assignmentId,
  loading = false,
}: StudentSubmissionsTableProps) {
  const router = useRouter()

  const handleGradeClick = (submissionId: string) => {
    router.push(TEACHER_ROUTES.ASSIGNMENT.SUBMISSION.GRADE(assignmentId, submissionId) as Route)
  }
  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Loading...</div>
  }

  if (submissions.length === 0) {
    return <div className="text-center py-8 text-muted-foreground">No submissions yet</div>
  }

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-black text-gray-400 uppercase tracking-wider px-4">
        STUDENT SUBMISSIONS ({submissions.length})
      </h3>

      <div className="border border-border rounded-lg py-6">
        <div className="space-y-0">
          <div
            className="grid gap-0 border-b border-border py-3 sticky top-0 bg-background px-4"
            style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
          >
            <div className="col-span-3 text-left text-sm font-medium text-foreground">Student</div>
            <div className="col-span-3 text-left text-sm font-medium text-foreground">
              Submitted At
            </div>
            <div className="col-span-2 text-left text-sm font-medium text-foreground">Status</div>
            <div className="col-span-2 text-left text-sm font-medium text-foreground">Grade</div>
            <div className="col-span-2 text-right text-sm font-medium text-foreground">Action</div>
          </div>

          {submissions.map((submission) => (
            <div
              key={submission.id}
              className="grid gap-0 border-b border-border py-3 hover:bg-muted/30 transition-colors px-4 items-center"
              style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
            >
              <div className="col-span-3 flex items-center gap-2">
                <div className="w-6 h-6 bg-avatar-bg text-slate-700 rounded-full flex items-center justify-center text-xs font-bold">
                  {submission.studentName?.charAt(0).toUpperCase() ?? "-"}
                </div>
                <span className="text-sm font-bold text-foreground">
                  {submission.studentName ?? "-"}
                </span>
              </div>
              <div className="col-span-3 text-xs text-muted-foreground">
                {submission.submittedAt ? formatDateWithTime(submission.submittedAt) : "-"}
              </div>
              <div className="col-span-2">
                <span
                  className={`inline-block px-2 py-1 text-[0.625rem] font-bold rounded-full ${getStatusColor(
                    submission.status
                  )}`}
                >
                  {SUBMISSION_STATUS[submission.status] || submission.status}
                </span>
              </div>
              <div className="col-span-2 text-sm font-black ">
                {submission.grade !== null ? `${submission.grade}/100` : "-"}
              </div>
              <div className="col-span-2 text-right">
                {submission.status === SUBMISSION_STATUS.SUBMITTED ? (
                  <button
                    onClick={() => handleGradeClick(submission.id)}
                    className="text-xs font-black text-blue-600 hover:text-blue-700 no-underline cursor-pointer"
                  >
                    Grade Now
                  </button>
                ) : (
                  <button
                    onClick={() => handleGradeClick(submission.id)}
                    className="text-xs font-black text-gray-600 hover:text-gray-700 no-underline cursor-pointer"
                  >
                    View Review
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
