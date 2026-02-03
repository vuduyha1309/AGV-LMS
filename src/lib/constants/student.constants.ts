import { UserStatus } from "@prisma/client"

export const STUDENT_PAGE = {
  TITLE: "Quản lý Sinh viên",
  DESCRIPTION: "Danh sách sinh viên và trạng thái hoạt động.",
  LOADING: "Đang tải dữ liệu...",
} as const

export const STUDENT_TABS = {
  ALL: "ALL",
  MINE: "MINE",
} as const
export const STUDENT_MESSAGES = {
  NO_PERMISSION: "Bạn chỉ có thể gửi email cho sinh viên trong khóa học của mình hoặc do bạn tạo.",

  RESEND: {
    CONFIRM: (name: string) => `Gửi lại email kích hoạt tài khoản cho ${name}?`,
    SUCCESS: "Đã gửi lại email kích hoạt thành công!",
    TOOLTIP: "Gửi lại mail kích hoạt",
  },

  RESET_PASSWORD: {
    CONFIRM: (name: string) => `Bạn có muốn reset mật khẩu và gửi email mới cho ${name}?`,
    SUCCESS: "Đã gửi email thành công!",
    TOOLTIP: "Gửi lại mật khẩu",
  },

  ERROR: "Gửi email thất bại.",
  NO_ACCESS_TOOLTIP: "Không thuộc quyền quản lý",
  UNKNOWN_NAME: "Chưa đặt tên",
  UNKNOWN_DATE: "--",
  NOT_FOUND: "Không tìm thấy sinh viên",
  ALREADY_ACTIVE: "Sinh viên này đã kích hoạt rồi.",
  FALLBACK_NAME: "Học viên",
} as const

export const STUDENT_STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  [UserStatus.ACTIVE]: {
    label: "Hoạt động",
    className: "bg-primary text-primary-foreground hover:bg-primary/90 border-none",
  },
  [UserStatus.PENDING]: {
    label: "Chờ kích hoạt",
    className: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none",
  },
  UNKNOWN: {
    label: "Không xác định",
    className: "bg-gray-100 text-gray-700 hover:bg-gray-100 border-none",
  },
}
export const CREATE_STUDENT_CONFIG = {
  PASSWORD_LENGTH: 8,
  TOKEN_BYTES: 32,
  TOKEN_EXPIRATION_MS: 24 * 60 * 60 * 1000,
  DEFAULT_AVATAR: (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`,
  FALLBACK_NAME: "Sinh viên",
} as const

export const CREATE_STUDENT_MESSAGES = {
  EMAIL_EXISTED: "Email này đã tồn tại trong hệ thống.",
  INVITE_LOG_DESC: "Mời sinh viên mới (kèm mật khẩu)",
} as const

export const TOKEN_TYPES = {
  VERIFY_EMAIL: "VERIFY_EMAIL",
  RESET_PASSWORD: "RESET_PASSWORD",
} as const
export const RESET_PASSWORD_MESSAGES = {
  NOT_FOUND: "Không tìm thấy sinh viên này trong hệ thống.",
  NO_PERMISSION:
    "Bạn không có quyền reset mật khẩu cho sinh viên này (Không phải sinh viên do bạn thêm hoặc đang giảng dạy).",

  LOG: {
    ACTION: "RESET_PASSWORD",
    REASON_CREATOR: "Quyền người tạo (Creator)",
    REASON_INSTRUCTOR: "Quyền giảng viên (Instructor)",
    DESCRIPTION: (email: string) => `Đã cấp lại mật khẩu cho ${email}`,
  },
} as const

export const DATE_CONFIG = {
  LOCALE: "vi-VN",
  OPTIONS: {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  } as const,
}

export const ADD_STUDENT_UI = {
  TRIGGER_BTN: "Thêm sinh viên",
  TITLE: "Thêm sinh viên mới",
  DESC: "Nhập email sinh viên. Hệ thống sẽ tự động kiểm tra nếu sinh viên đã tồn tại.",
  FORM: {
    EMAIL_LABEL: "Email sinh viên",
    EMAIL_PLACEHOLDER: "sinhvien@example.com",
    CANCEL_BTN: "Hủy",
    SUBMIT_BTN: "Thêm sinh viên",
    LOADING_BTN: "Đang xử lý...",
  },
  PREVIEW: {
    DEFAULT_NAME: "Chưa đặt tên",
    DEFAULT_AVATAR: "SV",
  },
} as const
