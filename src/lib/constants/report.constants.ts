import { ChecklistState } from "@/lib/types/report.types"

export const REPORT_CONFIG = {
  TITLES: {
    CREATE_REPORT: "Báo cáo ngày",
    DIALOG: "Báo cáo ngày",
    DESC: "Tổng kết hoạt động học tập của bạn trong ngày hôm nay.",
    ATTENDANCE: "Điểm danh",
    LEARNING: "Tiến độ học tập",
    ASSIGNMENT: "Kết quả bài tập",
    CHECKLIST: "Checklist hoạt động",
    SAVE_BTN: "Lưu báo cáo",
    SAVING_BTN: "Đang lưu...",
    TRIGGER_BTN: "Report",
    UNIT_SESSION: "buổi",
    UNIT_LESSON: "bài",
    EMPTY_ASSIGNMENT: "Không có bài tập",
    WAITING_GRADE: "Chờ chấm",
  },
  CHECKLIST_ITEMS: [
    {
      key: "attendance" as keyof ChecklistState,
      label: "Tham gia đầy đủ",
      activeClass: "text-[var(--info)] bg-[var(--info)]/10 border-[var(--info)]/20",
      tagColor: "text-[var(--info)] bg-[var(--info)]/10 border-[var(--info)]/20",
    },
    {
      key: "assignment" as keyof ChecklistState,
      label: "Nộp bài tập",
      activeClass: "text-[var(--completed)] bg-[var(--completed)]/10 border-[var(--completed)]/20",
      tagColor: "text-[var(--completed)] bg-[var(--completed)]/10 border-[var(--completed)]/20",
    },
    {
      key: "study" as keyof ChecklistState,
      label: "Ôn tập bài học",
      activeClass: "text-primary bg-primary/10 border-primary/20",
      tagColor: "text-primary bg-primary/10 border-primary/20",
    },
    {
      key: "participation" as keyof ChecklistState,
      label: "Thảo luận",
      activeClass: "text-[var(--warning)] bg-[var(--warning)]/10 border-[var(--warning)]/20",
      tagColor: "text-[var(--warning)] bg-[var(--warning)]/10 border-[var(--warning)]/20",
    },
  ] as const,
}

export const TEACHER_REPORT_CONFIG = {
  CHECKLIST_MAPPING: {
    attendance: {
      label: "Tham gia đầy đủ",
      className: "text-[var(--info)] bg-[var(--info)]/10 border-[var(--info)]/20",
    },
    assignment: {
      label: "Đã nộp bài tập",
      className: "text-[var(--completed)] bg-[var(--completed)]/10 border-[var(--completed)]/20",
    },
    study: {
      label: "Ôn tập bài cũ",
      className: "text-primary bg-primary/10 border-primary/20",
    },
    participation: {
      label: "Thảo luận tích cực",
      className: "text-[var(--warning)] bg-[var(--warning)]/10 border-[var(--warning)]/20",
    },
  } as Record<string, { label: string; className: string }>,

  MESSAGES: {
    EMPTY_DATA: "Chưa có báo cáo nào hôm nay",
    NO_ASSIGNMENT: "Không có bài tập",
    NO_CHECKLIST: "Không ghi nhận",
  },
}
export const REPORT_UI_CONFIG = {
  NOTE_TRUNCATE_LENGTH: 80,
  TRUNCATE_SUFFIX: "...",
  EMPTY_NOTE: "--",
}
export const ASSIGNMENT_STATUS_UI: Record<
  string,
  { label: string; bg: string; text: string; border: string }
> = {
  SUBMITTED: {
    label: "Đã nộp",
    bg: "bg-info/10",
    text: "text-info",
    border: "border-info/20",
  },
  LATE: {
    label: "Trễ hạn",
    bg: "bg-destructive/10",
    text: "text-destructive",
    border: "border-destructive/20",
  },
  GRADED: {
    label: "Đã chấm",
    bg: "bg-[var(--success)]/10",
    text: "text-[var(--success)]",
    border: "border-[var(--success)]/20",
  },
  PENDING: {
    label: "Đang làm",
    bg: "bg-muted",
    text: "text-muted-foreground",
    border: "border-border",
  },
}

export const ASSIGNMENT_SCORE_UI = {
  container: "bg-warning/10 border-warning/20",
  badge: "text-warning bg-warning/20",
}
