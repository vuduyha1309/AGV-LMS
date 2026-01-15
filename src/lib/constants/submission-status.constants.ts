import { SubmissionStatus } from "@prisma/client"

export const SUBMISSION_STATUS_LABEL: Record<SubmissionStatus, string> = {
  [SubmissionStatus.NOT_ASSIGNED]: "Chưa phải làm",
  [SubmissionStatus.NOT_SUBMITTED]: "Chưa nộp",
  [SubmissionStatus.SUBMITTED]: "Đã nộp",
  [SubmissionStatus.GRADED]: "Đã chấm điểm",
  [SubmissionStatus.LATE]: "Nộp trễ",
}

export const SUBMISSION_STATUS_COLOR: Record<SubmissionStatus, string> = {
  [SubmissionStatus.NOT_ASSIGNED]: "bg-gray-100 text-gray-700",
  [SubmissionStatus.NOT_SUBMITTED]: "bg-yellow-100 text-yellow-700",
  [SubmissionStatus.SUBMITTED]: "bg-blue-100 text-blue-700",
  [SubmissionStatus.GRADED]: "bg-green-100 text-green-700",
  [SubmissionStatus.LATE]: "bg-red-100 text-red-700",
}

export const STUDENT_ASSIGNMENT_TABS = [
  { id: "all", label: "Tất cả" },
  { id: SubmissionStatus.NOT_ASSIGNED, label: "Chưa phải làm" },
  { id: SubmissionStatus.NOT_SUBMITTED, label: "Chưa nộp" },
  { id: SubmissionStatus.SUBMITTED, label: "Đã nộp" },
  { id: SubmissionStatus.GRADED, label: "Đã chấm" },
  { id: SubmissionStatus.LATE, label: "Nộp trễ" },
]
