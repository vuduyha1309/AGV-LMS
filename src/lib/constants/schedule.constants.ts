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
    className: "bg-blue-50 text-blue-600 hover:bg-blue-100 border-blue-200",
  },
  PRACTICE: {
    label: "Bài tập",
    variant: "secondary",
    className: "bg-orange-50 text-orange-600 hover:bg-orange-100 border-orange-200",
  },
  EXAM: {
    label: "Lịch thi",
    variant: "destructive",
    className: "",
  },
}

export type ExamType = "MIDTERM" | "FINAL" | "QUIZ" | "DEFENSE"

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
  QUIZ: {
    label: "Kiểm tra",
    variant: "outline",
    className: "",
  },
  DEFENSE: {
    label: "Bảo vệ đồ án",
    variant: "default",
    className: "",
  },
}

export const SCHEDULE_DEFAULTS = {
  LOCATION_CLASS: "Phòng học trực tuyến",
  LOCATION_ONLINE: "Online Meeting",
  INSTRUCTOR: "Giảng viên",
  STUDENT_FALLBACK: "Sinh viên ẩn danh",
  TEACHER_SELF: "Tôi",
  LOCATION_EXAM: "Phòng thi", // Thêm
  DURATION_SUFFIX: " phút", // Thêm
}

export const TEACHER_SCHEDULE_UI = {
  PAGE: {
    TITLE: "Lịch giảng dạy",
    DESC: "Quản lý lịch dạy và lịch thi của bạn",
  },
  TABS: {
    SCHEDULE: "Lịch giảng dạy",
    EXAM: "Lịch coi thi",
    REPORT: "Báo cáo hoạt động",
  },
  FILTER: {
    TYPE_PLACEHOLDER: "Chọn loại",
    TYPES: {
      DAY: "Theo Ngày",
      WEEK: "Theo Tuần",
      MONTH: "Theo Tháng",
      YEAR: "Theo Năm",
      ALL: "Tất cả",
    },
    DATE_LABEL: "Chọn mốc:",
    VIEWING_LABEL: "Đang xem dữ liệu",
  },
  RANGE_PREFIX: {
    DAY: "Ngày:",
    WEEK: "Tuần:",
    MONTH: "Tháng:",
    YEAR: "Năm:",
    ALL: "Tất cả lịch sử",
  },
  LOADING: "Đang tải dữ liệu báo cáo...",
  DATE_FORMAT: {
    DAY: "dd/MM/yyyy",
    WEEK_START: "dd/MM",
    WEEK_END: "dd/MM/yyyy",
    MONTH: "MM/yyyy",
    YEAR: "yyyy",
  },
} as const

export const STUDENT_SCHEDULE_UI = {
  PAGE: {
    TITLE: "Lịch trình học tập",
    DESC: "Thời khóa biểu tự động và lịch thi",
    LOADING: "Đang tải dữ liệu...",
    EMPTY_SCHEDULE: "Bạn chưa có lịch học nào.",
  },
  TABS: {
    SCHEDULE: "Lịch học",
    EXAM: "Lịch thi",
  },
  FILTER: {
    LABEL: "Xem lịch:",
    RESET_BTN: "Về hôm nay",
    WEEK_PREFIX: "Tuần:",
  },

  EMPTY: {
    TITLE: "Không có lịch học nào trong tuần này.",
    DESC: "Vui lòng chọn tuần khác ở bộ lọc phía trên.",
  },
  LOADING: "Đang tải lịch trình...",
  DATE_FORMAT: {
    WEEK_START: "dd/MM",
    WEEK_END: "dd/MM/yyyy",
  },
} as const

export const SCHEDULE_UI = {
  CARD: {
    NO_DATA: "Không có lịch học",
  },
}

export const DEFAULT_FILTER_TYPE = "WEEK"
export const REPORT_FILTER_VALUES = ["DAY", "WEEK", "MONTH", "YEAR", "ALL"] as const
