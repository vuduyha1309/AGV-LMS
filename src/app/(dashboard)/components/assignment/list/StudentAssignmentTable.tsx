"use client"

import initStudentSubmission from "@/app/(dashboard)/data/mutations/submission/init-student-submission.mutation"
import { ASSIGNMENT_TABLE_ICONS, STUDENT_ROUTES } from "@/lib/constants"
import {
  SUBMISSION_STATUS_COLOR,
  SUBMISSION_STATUS_LABEL,
} from "@/lib/constants/submission-status.constants"
import { formatDurationToHours } from "@/lib/helpers/format-times"
import { useMutation } from "@blitzjs/rpc"
import { SubmissionStatus } from "@prisma/client"
import { Route } from "next"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface StudentAssignment {
  id: string
  title: string | null
  duration: number | null
  assignmentStatus: string
  courseName: string
  moduleName: string
  submissionStatus: SubmissionStatus | null
  submittedAt: Date | null
  score: number | null
}

interface StudentAssignmentTableProps {
  assignments: StudentAssignment[]
  loading: boolean
}

const getSubmissionStatusLabel = (status: SubmissionStatus | null): string => {
  if (!status) return "Chưa phải làm"
  return SUBMISSION_STATUS_LABEL[status] || status
}

const getSubmissionStatusColor = (status: SubmissionStatus | null): string => {
  if (!status) return "bg-gray-100 text-gray-700"
  return SUBMISSION_STATUS_COLOR[status] || "bg-gray-100 text-gray-700"
}

export function StudentAssignmentTable({ assignments, loading }: StudentAssignmentTableProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [initSubmission] = useMutation(initStudentSubmission)

  useEffect(() => {
    setIsLoading(loading)
  }, [loading])

  const handleViewAssignment = async (
    assignmentId: string,
    submissionStatus: SubmissionStatus | null
  ) => {
    try {
      // If no submission exists, create one first
      if (
        !submissionStatus ||
        submissionStatus === "NOT_ASSIGNED" ||
        submissionStatus === "NOT_SUBMITTED"
      ) {
        // Initialize submission in database
        await initSubmission({ assignmentId })
      }

      // Navigate to assignment detail page
      router.push(STUDENT_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
    } catch (error) {
      console.error("Error initializing submission:", error)
      // Still navigate even if there's an error
      router.push(STUDENT_ROUTES.ASSIGNMENT.VIEW(assignmentId) as Route)
    }
  }

  if (isLoading) {
    return <p className="p-4 text-center text-gray-500">Đang tải...</p>
  }

  if (assignments.length === 0) {
    return <p className="p-4 text-center text-gray-500">Bạn chưa có bài tập nào</p>
  }

  // Sort assignments by courseName so same course assignments are grouped together
  const sortedAssignments = [...assignments].sort((a, b) =>
    a.courseName.localeCompare(b.courseName)
  )

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl overflow-hidden">
      {/* Table Header */}
      <div
        className="grid grid-cols-12 px-6 py-4 border-b border-gray-200 bg-white sticky top-0"
        style={{ columnGap: "16px" }}
      >
        <div className="col-span-3 text-sm font-medium text-gray-900">Tên bài tập</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Khóa học</div>
        <div className="col-span-2 text-sm font-medium text-gray-900">Thời lượng</div>
        <div className="col-span-3 text-sm font-medium text-gray-900">Trạng thái</div>
        <div className="col-span-2 text-sm font-medium text-gray-900 text-right">Thao tác</div>
      </div>

      {/* Assignment Rows */}
      {sortedAssignments.map((assignment) => (
        <div
          key={assignment.id}
          className="grid grid-cols-12 px-6 py-4 border-b border-gray-100 transition-colors items-center group hover:bg-gray-50"
          style={{ columnGap: "16px" }}
        >
          <div className="col-span-3 flex items-center gap-3">
            <div className="flex-shrink-0 p-2 flex items-center justify-center rounded-[14px] bg-blue-100 transition-all group-hover:bg-primary-blue">
              <ASSIGNMENT_TABLE_ICONS.FILE_TEXT
                className="w-5 h-5 text-primary-blue transition-all group-hover:text-white"
                strokeWidth={1.5}
              />
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 text-sm truncate">
                {assignment.title || "Untitled Assignment"}
              </p>
              <p className="text-xs text-gray-500">{assignment.moduleName}</p>
            </div>
          </div>

          <div className="col-span-2 flex items-center text-xs text-gray-600 font-medium truncate">
            {assignment.courseName}
          </div>

          <div className="col-span-2 flex items-center text-xs text-gray-600 font-medium">
            {formatDurationToHours(assignment.duration)}
          </div>

          <div className="col-span-3 flex items-center">
            <span
              className={`inline-block px-3 py-1 text-[11px] font-semibold rounded-full ${getSubmissionStatusColor(
                assignment.submissionStatus
              )}`}
            >
              {getSubmissionStatusLabel(assignment.submissionStatus)}
            </span>
          </div>

          <div className="col-span-2 flex justify-end">
            <button
              className="font-bold text-xs transition-colors hover:text-primary-blue text-primary-blue"
              onClick={() => handleViewAssignment(assignment.id, assignment.submissionStatus)}
            >
              XEM
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
