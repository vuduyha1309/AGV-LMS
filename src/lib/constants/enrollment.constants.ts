export const ENROLLMENT_CONSTANTS = {
  ERRORS: {
    COURSE_NOT_FOUND: "Khóa học không tồn tại",
    MAX_STUDENTS_EXCEEDED: (remaining: number) =>
      `Khóa học đã đạt giới hạn học sinh. Còn ${remaining} slot trống.`,
  },
  DEFAULTS: {
    SESSION_TITLE: "Buổi học",
    STUDENT_NAME: "Học viên",
    TEACHER_NAME: "Giáo viên",
    EXAM_PREFIX: "Thi cuối khóa: ",
    EXAM_DURATION_MINUTES: 90,
  },
} as const
