import { ChecklistState } from "@/lib/types/report.types"

export const REPORT_CONFIG = {
  TITLES: {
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
