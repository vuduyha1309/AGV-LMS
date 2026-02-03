"use client"

import type { AssignmentDetail } from "@/app/(dashboard)/data/queries/assigment/get-assignment-detail.query"
import { LINK_COLORS, SUBMISSION_STATUS_COLOR, SUBMISSION_STATUS_LABEL } from "@/lib/constants"
import { formatDateWithTime } from "@/lib/helpers"
import { SubmissionStatus } from "@prisma/client"

type StudentSubmissionRowProps = {
  submission: AssignmentDetail["submissions"][0]
  assignmentId: string
  onGradeClick: (submissionId: string) => void
}

export function StudentSubmissionRow({ submission, onGradeClick }: StudentSubmissionRowProps) {
  return (
    <div
      className="grid gap-0 border-b border-border py-3 hover:bg-muted/30 transition-colors px-4 items-center"
      style={{ gridTemplateColumns: "repeat(12, minmax(0, 1fr))" }}
    >
      <div className="col-span-3 flex items-center gap-2">
        <div className="w-6 h-6 bg-avatar-bg text-slate-700 rounded-full flex items-center justify-center text-xs font-bold">
          {submission.studentName?.charAt(0).toUpperCase() ?? "-"}
        </div>
        <span className="text-sm font-bold text-foreground">{submission.studentName ?? "-"}</span>
      </div>
      <div className="col-span-3 text-xs text-muted-foreground">
        {submission.submittedAt ? formatDateWithTime(submission.submittedAt) : "-"}
      </div>
      <div className="col-span-2">
        <span
          className={`inline-block px-2 py-1 text-[0.625rem] font-bold rounded-full ${
            SUBMISSION_STATUS_COLOR[submission.status]
          }`}
        >
          {SUBMISSION_STATUS_LABEL[submission.status] || submission.status}
        </span>
      </div>
      <div className="col-span-2 text-sm font-black ">
        {submission.grade !== null ? `${submission.grade}/100` : "Chưa chấm"}
      </div>
      <div className="col-span-2 text-right">
        {submission.status === SubmissionStatus.SUBMITTED ? (
          <button
            onClick={() => onGradeClick(submission.id)}
            className={`text-xs font-black ${LINK_COLORS.PRIMARY} no-underline cursor-pointer`}
          >
            Chấm điểm
          </button>
        ) : (
          <button
            onClick={() => onGradeClick(submission.id)}
            className="text-xs font-black text-gray-600 hover:text-gray-700 no-underline cursor-pointer"
          >
            Xem chi tiết
          </button>
        )}
      </div>
    </div>
  )
}
