// Authorization error messages (Server-side)
export const AUTH_ERRORS = {
  NOT_LOGGED_IN: "Vui lòng đăng nhập",
  NOT_AUTHORIZED: "Bạn không có quyền thực hiện thao tác này",
  NOT_ENROLLED: "Bạn chưa đăng ký khóa học này",
  COURSE_NOT_FOUND: "Không tìm thấy khóa học hoặc bạn không có quyền truy cập",
  MODULE_NOT_FOUND: "Không tìm thấy mô-đun hoặc bạn không có quyền truy cập",
  LESSON_NOT_FOUND: "Không tìm thấy bài học hoặc bạn không có quyền truy cập",
} as const

// Client-side authorization
export const CLIENT_AUTH = {
  REDIRECT: {
    LOGIN: "/login",
    TEACHER_DASHBOARD: "/teacher",
    STUDENT_DASHBOARD: "/student",
  },
  MESSAGES: {
    ACCESS_DENIED_TITLE: "Không có quyền truy cập",
    ACCESS_DENIED_DESCRIPTION: "Bạn không có quyền truy cập trang này.",
    NOT_LOGGED_IN: "Vui lòng đăng nhập để tiếp tục",
    WRONG_ROLE: "Bạn không có quyền truy cập trang này",
    NOT_ENROLLED: "Bạn chưa đăng ký khóa học này",
    NOT_OWNER: "Bạn không có quyền truy cập tài nguyên này",
    GO_BACK: "Quay lại",
    GO_HOME: "Về trang chủ",
  },
} as const
