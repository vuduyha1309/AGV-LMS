import { NotificationType } from "db"

export const ASSIGNMENT_DEFAULTS = {
  TITLE: "Bài tập không có tên",
  DESCRIPTION: null,
  INSTRUCTIONS: null,
  DURATION: 60,
  MAX_SCORE: 100,
  ASSIGNMENT_STATUS: "DRAFT",
  TAGS: [],
  SHOULD_REQUIRE_FILE_UPLOAD: true,
  SHOULD_SHUFFLE_QUESTIONS: false,
} as const

export const ASSIGNMENT_PAGINATION = {
  QUESTIONS_PER_PAGE: 10,
  SUBMISSIONS_PER_PAGE: 10,
} as const

export const SUBMISSION_STATUS_COLORS = {
  NOT_ASSIGNED: "bg-gray-100 text-gray-700",
  NOT_SUBMITTED: "bg-yellow-100 text-yellow-700",
  SUBMITTED: "bg-blue-100 text-blue-700",
  GRADED: "bg-green-100 text-green-700",
  LATE: "bg-red-100 text-red-700",
} as const

export const ASSIGNMENT_STATUS_UI: Record<string, { label: string; className: string }> = {
  DRAFT: {
    label: "Bản nháp",
    className: "bg-yellow-100 text-yellow-700",
  },
  PUBLISHED: {
    label: "Công khai",
    className: "bg-blue-100 text-blue-700",
  },
} as const

export const ASSIGNMENT_LABELS = {
  QUESTION_PREFIX: "Câu",
  NEW_QUESTION: "Câu hỏi mới",
  SINGLE_CHOICE: "Lựa chọn đơn",
  FILL_BLANK: "Điền vào chỗ trống",
} as const

export const ASSIGNMENT_MESSAGES = {
  SUBMISSION_AUTO_SUBMITTED: {
    type: NotificationType.ASSIGNMENT_SUBMITTED,
    title: "Bài tập đã được tự động nộp",
    message: "Bài tập đã được tự động nộp do hết thời gian làm bài.",
  } as unknown as NotificationType,
  MIN_OPTIONS_REQUIRED: "Phải có ít nhất 2 lựa chọn",
  ASSIGNMENT_NOT_FOUND: "Không tìm thấy bài tập",
  ASSIGNMENT_ID_MISSING: "Assignment ID không tồn tại",
  NO_PERMISSION: "Bạn không có quyền thực hiện thao tác này",
  NO_QUESTIONS: "Bài tập phải có ít nhất một câu hỏi",
  INVALID_DURATION: "Thời lượng phải lớn hơn 0",
  INVALID_TITLE: "Tiêu đề bài tập là bắt buộc",
  INVALID_INSTRUCTIONS: "Hướng dẫn là bắt buộc",
  INVALID_DESCRIPTION: "Mô tả bài tập là bắt buộc",
  INVALID_RUBRIC: "Tiêu chí đánh giá là bắt buộc",
  INVALID_PERMISSIONS: "Bạn không có quyền chỉnh sửa bài tập này",
  SUCCESS_CREATED: "Tạo bài tập thành công",
  SUCCESS_UPDATED: "Cập nhật bài tập thành công",
  SUCCESS_PUBLISHED: "Tạo bài tập thành công",
  SUCCESS_UPDATED_EDIT: "Bài tập đã được cập nhật thành công!",
  ERROR_PUBLISHED: "Có lỗi xảy ra khi xuất bản bài tập",
  ERROR_GENERIC: "Có lỗi xảy ra",
  VALIDATION_ERROR: "Lỗi xác thực",
  EMPTY_QUESTION: "Câu hỏi không được để trống",
  EMPTY_ANSWER: "Phải có câu trả lời cho câu hỏi",
  EMPTY_OPTIONS: "Các lựa chọn không được để trống",
  INSUFFICIENT_OPTIONS: "Câu hỏi trắc nghiệm phải có ít nhất 2 lựa chọn",
  INVALID_MAX_SCORE: "Điểm tối đa bài tập phải bằng 100",
} as const

export const RUBRIC_ERROR_MESSAGES = {
  SAVE_FAILED: "Lỗi khi lưu tiêu chí",
  AUTOSAVE_FAILED: "Lỗi khi tự động lưu tiêu chí",
} as const

export const ASSIGNMENT_ERROR_MESSAGES_SAVE = {
  VALIDATION_FAILED: "Validation failed",
  SAVE_FAILED: "Có lỗi xảy ra khi lưu bài tập",
} as const

export const ASSIGNMENT_ERROR_MESSAGES = {
  VALIDATION_FAILED: "Validation failed",
  SAVE_FAILED: "Có lỗi xảy ra khi lưu bài tập",
  ASSIGNMENT_NOT_FOUND: "Không tìm thấy bài tập",
  NOT_FOUND: "Assignment not found",
  NOT_AUTHENTICATED: "Not authenticated",
  ASSIGNMENT_NOT_LINKED_TO_LESSON: "Assignment must be linked to a lesson",
  ERROR_FETCHING_ASSIGNMENT_DETAIL: "Error fetching student assignment detail",
  DUPLICATE_ASSIGNMENT_IN_COURSE:
    "Bài tập này đã tồn tại trong khóa học. Mỗi bài tập chỉ có thể được thêm một lần vào một khóa học.",
} as const

export const RUBRIC_MUTATION_ERRORS = {
  NOT_FOUND: "Bài tập không tồn tại",
  RUBRIC_ITEM_NOT_FOUND: "Rubric item does not exist",
} as const

export const ASSIGNMENT_VALIDATION = {
  MIN_OPTIONS: 2,
  MIN_DURATION: 1,
  MAX_DURATION: 360,
  MIN_MAX_SCORE: 1,
  MAX_MAX_SCORE: 1000,
  TITLE_MAX_LENGTH: 200,
  DESCRIPTION_MAX_LENGTH: 1000,
  INSTRUCTIONS_MAX_LENGTH: 2000,
  RUBRIC_TITLE_MAX_LENGTH: 100,
  RUBRIC_DESCRIPTION_MAX_LENGTH: 500,
  QUESTION_TEXT_MAX_LENGTH: 500,
  QUESTION_OPTION_MAX_LENGTH: 200,
  FILL_BLANK_ANSWER_MAX_LENGTH: 300,
} as const
export const UPLOAD_FILE_ERROR_MESSAGES = {
  UPLOAD_FAILED: "Lỗi khi tải lên tệp",
  DOWLOAD_FAILED: "Lỗi khi tải xuống tệp",
}
export const ASSIGNMENT_PATTERNS = {
  EXTRACT_NUMBER: /(\d+)$/,
  SINGLE_CHOICE_LETTER: /^[A-D]/i,
} as const

export const FIRST_ASSIGNMENT_INDEX = 0

export const QUESTION_ERROR_MESSAGES = {
  NOT_FOUND: "Câu hỏi không tồn tại. Nó có thể đã bị xóa.",
  EMPTY_QUESTION_PUBLISHED: "Không thể để trống câu hỏi cho bài tập đã công khai",
  EMPTY_ANSWER_PUBLISHED: "Không thể để trống đáp án cho bài tập đã công khai",
} as const

export const QUESTION_CONFIRM_MESSAGES = {
  DELETE_QUESTION: "Bạn chắc chắn muốn xóa câu hỏi này?",
  DELETE_OPTION: "Bạn chắc chắn muốn xóa lựa chọn này?",
} as const

export const QUESTION_ALERT_MESSAGES = {
  MIN_OPTIONS_REQUIRED: "Phải có ít nhất 2 lựa chọn",
  NOT_AUTHENTICATED: "Not authenticated",
  ASSIGNMENT_NOT_LINKED_TO_LESSON: "Assignment must be linked to a lesson",
  ERROR_FETCHING_ASSIGNMENT_DETAIL: "Error fetching student assignment detail",
  NOT_FOUND: "Assignment not found",
  DUPLICATE_ASSIGNMENT_IN_COURSE:
    "Bài tập này đã tồn tại trong khóa học. Mỗi bài tập chỉ có thể được thêm một lần vào một khóa học.",
} as const

export const ANSWER_DISPLAY_COLORS = {
  SUBMITTED_ANSWER: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    text: "text-blue-900",
    badge: "text-blue-700 bg-blue-100",
  },
  CORRECT_ANSWER: {
    bg: "bg-green-50",
    border: "border-green-300",
    text: "text-green-700",
    icon: "text-green-700",
  },
  WRONG_ANSWER: {
    bg: "bg-red-50",
    border: "border-red-300",
    text: "text-red-700",
    badge: "text-red-700 bg-red-100",
  },
  HOVER_STATE: {
    bg: "hover:bg-blue-50",
    border: "hover:border-blue-300",
  },
} as const

export const LINK_COLORS = {
  PRIMARY: "text-blue-600 hover:text-blue-700",
  PRIMARY_BUTTON: "text-blue-600 hover:text-blue-700 hover:bg-blue-50",
} as const
