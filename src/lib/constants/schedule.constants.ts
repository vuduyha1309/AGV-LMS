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
    className: "bg-purple-50 text-purple-700 hover:bg-purple-100 border-transparent",
  },
  DEFENSE: {
    label: "Bảo vệ",
    variant: "default",
    className: "bg-slate-800 text-white hover:bg-slate-700 border-transparent",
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

export const SCHEDULE_UI = {
  CARD: {
    REPORT_BTN: "Report",
    NO_DATA: "Không có lịch học",
  },
  EXAM_CARD: {
    TITLE: "Lịch thi sắp tới",
    SUBTITLE: "Các kỳ thi trong thời gian tới",
    REPORT_BTN: "Report",
    NO_DATA: "Chưa có lịch thi nào",
  },
} as const

export const TEACHER_SCHEDULE_UI = {
  PAGE: {
    TITLE: "Lịch trình giảng dạy",
    DESC: "Theo dõi toàn bộ lịch dạy và lịch thi của sinh viên",
    LOADING: "Đang tải dữ liệu...",
    EMPTY_SCHEDULE: "Bạn chưa có lịch dạy nào sắp tới.",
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
    LABEL: "Chọn ngày để xem tuần:",
    RESET_BTN: "Về tuần này",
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

export const REPORT_FILTER_VALUES = ["DAY", "WEEK", "MONTH", "YEAR", "ALL"] as const

export const DEFAULT_FILTER_TYPE = "DAY"
