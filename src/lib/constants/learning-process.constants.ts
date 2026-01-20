export const LEARNING_PROCESS_UI = {
  HEADER: {
    BACK: "Quay lại",
    TITLE: "Tiến độ học tập",
    DEFAULT_GRADE: "Chưa xếp loại",
  },
  ACTIVITY: {
    ENROLLMENT: {
      TYPE: "ENROLLMENT",
      TITLE: "Tham gia khóa học",
    },
    ASSIGNMENT: {
      TYPE: "ASSIGNMENT",
      TITLE: "Nộp bài tập",
      SCORE_PREFIX: "Điểm:",
      PENDING: "Chờ chấm",
    },
  },
  STATUS: {
    LOADING: "Đang tải dữ liệu hồ sơ...",
    NOT_FOUND: "Không tìm thấy sinh viên",
    EMPTY_TITLE: "Chưa đăng ký khóa học",
    EMPTY_DESC: "Sinh viên này chưa tham gia khóa học nào.",
  },
} as const
