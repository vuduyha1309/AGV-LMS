export type ScheduleType = "LECTURE" | "PRACTICE" | "EXAM"

interface ScheduleTypeConfig {
  label: string
  variant: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

export const SCHEDULE_CONFIG: Record<ScheduleType, ScheduleTypeConfig> = {
  LECTURE: {
    label: "Bài giảng",
    variant: "secondary",
    className: "bg-blue-50 text-blue-600 hover:bg-blue-100 border-transparent",
  },
  PRACTICE: {
    label: "Thực hành",
    variant: "secondary",
    className: "bg-green-50 text-green-600 hover:bg-green-100 border-transparent",
  },
  EXAM: {
    label: "Thi",
    variant: "destructive",
    className: "",
  },
}
export type ExamType = "MIDTERM" | "FINAL"

export const EXAM_CONFIG: Record<ExamType, ScheduleTypeConfig> = {
  MIDTERM: {
    label: "Giữa kỳ",
    variant: "secondary",
    className: "bg-yellow-50 text-yellow-700 hover:bg-yellow-100 border-transparent",
  },
  FINAL: {
    label: "Cuối kỳ",
    variant: "destructive",
    className: "bg-red-50 text-red-700 hover:bg-red-100 border-transparent",
  },
}
export const SCHEDULE_DEFAULTS = {
  LOCATION_CLASS: "Phòng học trực tuyến",
  LOCATION_EXAM: "Phòng thi",
  INSTRUCTOR: "Giảng viên",
  DURATION_SUFFIX: " phút",
  LOCATION_ONLINE: "Online",
  TEACHER_SELF: "Tôi (Giáo viên)",
  STUDENT_FALLBACK: "Sinh viên",
} as const
