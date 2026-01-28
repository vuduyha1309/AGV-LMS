export const VALIDATION_LIMITS = {
  COURSE: {
    TITLE_MIN: 5,
    TITLE_MAX: 100,
    DESCRIPTION_MAX: 2000,
    MAX_STUDENTS_MIN: 1,
    MAX_STUDENTS_MAX: 99999999999,
  },
  MODULE: {
    TITLE_MIN: 5,
    TITLE_MAX: 100,
  },
  LESSON: {
    TITLE_MIN: 5,
    TITLE_MAX: 100,
    DURATION_MIN: 0,
    DURATION_MAX: 99999999999, // in minutes
    CONTENT_MAX: 99999999999,
  },
} as const

export const VALIDATION_MESSAGES = {
  COURSE: {
    TITLE_MIN: `Tiêu đề khóa học phải có ít nhất ${VALIDATION_LIMITS.COURSE.TITLE_MIN} ký tự`,
    TITLE_MAX: `Tiêu đề khóa học không được vượt quá ${VALIDATION_LIMITS.COURSE.TITLE_MAX} ký tự`,
    DESCRIPTION_MAX: `Mô tả không được vượt quá ${VALIDATION_LIMITS.COURSE.DESCRIPTION_MAX} ký tự`,
    MAX_STUDENTS_MIN: `Số lượng sinh viên tối thiểu là ${VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MIN}`,
    MAX_STUDENTS_MAX: `Số lượng sinh viên tối đa là ${VALIDATION_LIMITS.COURSE.MAX_STUDENTS_MAX}`,
  },
  MODULE: {
    TITLE_MIN: `Tên module phải có ít nhất ${VALIDATION_LIMITS.MODULE.TITLE_MIN} ký tự`,
    TITLE_MAX: `Tên module không được vượt quá ${VALIDATION_LIMITS.MODULE.TITLE_MAX} ký tự`,
  },
  LESSON: {
    TITLE_MIN: `Tiêu đề bài học phải có ít nhất ${VALIDATION_LIMITS.LESSON.TITLE_MIN} ký tự`,
    TITLE_MAX: `Tiêu đề bài học không được vượt quá ${VALIDATION_LIMITS.LESSON.TITLE_MAX} ký tự`,
    DURATION_MIN: `Thời lượng không được nhỏ hơn ${VALIDATION_LIMITS.LESSON.DURATION_MIN} phút`,
    DURATION_MAX: `Thời lượng không được vượt quá ${VALIDATION_LIMITS.LESSON.DURATION_MAX} phút`,
    CONTENT_MAX: `Nội dung bài học không được vượt quá ${VALIDATION_LIMITS.LESSON.CONTENT_MAX} ký tự`,
    VIDEO_URL_REQUIRED: "URL Video không được để trống",
    VIDEO_URL_INVALID: "URL Video không hợp lệ",
    CONTENT_REQUIRED: "Nội dung bài học không được để trống",
    DURATION_REQUIRED: "Thời lượng không được để trống",
  },
  COMMON: {
    REQUIRED: "Trường này là bắt buộc",
    INVALID_ID: "ID không hợp lệ",
    INVALID_UUID: "UUID không hợp lệ",
  },
} as const
