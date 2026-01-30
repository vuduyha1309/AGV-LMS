import { UserRole } from "@prisma/client"

export const AUTH_MESSAGES = {
  INVALID_CREDENTIALS: "Email hoặc mật khẩu không chính xác",
  ACCOUNT_PENDING: "Tài khoản chưa được kích hoạt. Vui lòng kiểm tra email để kích hoạt.",
  ACCOUNT_BLOCKED: "Tài khoản này đã bị khóa.",
  WRONG_ROLE: (currentRole: string, targetLabel: string) =>
    `Tài khoản này có vai trò là ${currentRole}, vui lòng chọn đúng thẻ ${targetLabel} để đăng nhập.`,
} as const

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.TEACHER]: "Giảng viên",
  [UserRole.STUDENT]: "Sinh viên",
  [UserRole.ADMIN]: "Quản trị viên",
}

export const AUTH_CONFIG = {
  DELAY_MS: 750,
  REDIRECT_DELAY_MS: 3000,
  PASSWORD_MIN_LENGTH: 6,
  BCRYPT_SALT_ROUNDS: 10,
}
export const VERIFY_EMAIL_UI = {
  MESSAGES: {
    NO_TOKEN: "Không tìm thấy mã xác thực.",
    DEFAULT_ERROR: "Xác thực thất bại.",
    KEYWORD_EXPIRED: "hết hạn",
  },

  LOADING: {
    TITLE: "Đang xác thực...",
    DESC: "Hệ thống đang kiểm tra thông tin của bạn.",
  },

  SUCCESS: {
    TITLE: "Kích hoạt thành công!",
    DESC: "Tài khoản sinh viên của bạn đã sẵn sàng. Hãy đăng nhập để bắt đầu học tập.",
    BUTTON: "Đăng nhập ngay",
  },

  EXPIRED: {
    TITLE: "Link đã hết hạn",
    ALERT:
      "Liên kết kích hoạt này chỉ có hiệu lực trong vòng 24 giờ và hiện không còn sử dụng được nữa.",
    INSTRUCTION: "Vui lòng liên hệ với giáo viên của bạn để yêu cầu gửi lại lời mời mới.",
  },

  ERROR: {
    TITLE: "Kích hoạt thất bại",
    DESC: "Link có thể đã hết hạn hoặc không hợp lệ.",
  },

  COMMON: {
    BACK_HOME: "Quay về trang chủ",
  },

  ROUTES: {
    LOGIN: "/login",
    HOME: "/",
  },
} as const

export const RESET_PASSWORD_UI = {
  ERRORS: {
    MATCH: "Mật khẩu xác nhận không khớp.",
    LENGTH: `Mật khẩu phải có ít nhất ${AUTH_CONFIG.PASSWORD_MIN_LENGTH} ký tự.`,
    TOKEN_INVALID: "Đường dẫn không hợp lệ hoặc đã hết hạn.",
    NO_TOKEN: "Đường dẫn không hợp lệ (Thiếu mã xác thực).",
    GENERIC: "Có lỗi xảy ra. Vui lòng thử lại.",
    ZOD_TOO_SMALL: `Dữ liệu không hợp lệ. Mật khẩu quá ngắn (tối thiểu ${AUTH_CONFIG.PASSWORD_MIN_LENGTH} ký tự).`,
  },

  SUCCESS: {
    TITLE: "Đổi mật khẩu thành công!",
    DESC: "Mật khẩu của bạn đã được cập nhật. Đang chuyển hướng đến trang đăng nhập...",
    BUTTON: "Đăng nhập ngay",
  },

  FORM: {
    LABEL_PASS: "Mật khẩu mới",
    LABEL_CONFIRM: "Nhập lại mật khẩu",
    PLACEHOLDER: "••••••",
    BTN_SUBMIT: "Đặt lại mật khẩu",
    BTN_LOADING: "Đang cập nhật...",
    BTN_RETRY: "Yêu cầu lại",
  },
} as const

export const FORGOT_PASSWORD_CONFIG = {
  TOKEN_EXPIRATION_HOURS: 4,
  TOKEN_TYPE: "RESET_PASSWORD",
} as const

export const FORGOT_PASSWORD_MESSAGES = {
  EMAIL_NOT_FOUND: "Email không chính xác hoặc chưa được đăng ký trong hệ thống.",
} as const
export const LOGIN_UI = {
  FORM: {
    EMAIL_LABEL: "Địa chỉ Email",
    EMAIL_PLACEHOLDER: "demo@minilms.com",
    PASSWORD_LABEL: "Mật khẩu",
    PASSWORD_PLACEHOLDER: "••••••••",
    FORGOT_PASSWORD: "QUÊN MẬT KHẨU?",
    BTN_LOADING: "Đang xử lý...",
    BTN_LOGIN: (roleName: string) => `Đăng nhập với vai trò ${roleName}`,
  },
  MESSAGES: {
    ROLE_ERROR_KEYWORD: "vai trò",
    AUTH_ERROR_NAME: "AuthenticationError",
    INVALID_CREDENTIALS: "Email hoặc mật khẩu không chính xác",
    GENERIC_ERROR: "Đăng nhập thất bại, vui lòng thử lại",
  },
  ROLES: {
    STUDENT: "Sinh viên",
    TEACHER: "Giảng viên",
  },
  ROUTES: {
    TEACHER_DASHBOARD: "/teacher",
    STUDENT_DASHBOARD: "/student",
    FORGOT_PASSWORD: "/forgot-password",
  },
} as const
