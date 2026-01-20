export const STUDENT_PROGRESS_UI = {
  PAGE: {
    TITLE: "Tiến độ học tập của tôi",
    DESCRIPTION: "Theo dõi thành tích và thống kê khóa học của bạn",
  },
  OVERALL: {
    TITLE: "Hoàn thành tổng thể",
    SUBTITLE: "Mức độ hoàn thành tất cả khóa học",
    ENCOURAGEMENT: {
      HIGH: "Tiếp tục phát huy!",
      LOW: "Hãy bắt đầu khóa học đầu tiên!",
    },
  },
  STREAK: {
    TITLE: "Chuỗi học tập",
    UNIT: "Ngày",
    MESSAGE: {
      POSITIVE: "Bạn đang làm rất tốt",
      NEUTRAL: "Bắt đầu học ngay hôm nay",
    },
  },
  COURSES: {
    TITLE: "Chi tiết khóa học",
    SUBTITLE: "Tiến độ của bạn theo từng khóa học",
    EMPTY: "Chưa đăng ký khóa học nào.",
  },
  GRADES: {
    TITLE: "Điểm gần đây",
    SUBTITLE: "Hiệu suất trong các bài tập mới nhất",
    EMPTY: "Chưa có bài tập nào được chấm điểm.",
    DEFAULT_TITLE: "Bài tập không tên",
  },
}

export const PROGRESS_COLORS = {
  // Card
  OVERALL_CARD_BG: "bg-primary",
  OVERALL_CARD_TEXT: "text-primary-foreground",
  OVERALL_BAR_BG: "bg-primary-foreground/20",
  OVERALL_BAR_FILL: "bg-primary-foreground",

  // Streak (Warning - Orange)
  STREAK_ICON_BOX: "bg-warning/10",
  STREAK_ICON: "text-warning fill-warning",
  STREAK_TEXT: "text-foreground",

  // Trend (Completed - Green)
  TREND_BOX: "bg-completed/10",
  TREND_TEXT: "text-completed",

  // Chart Bars
  CHART_BAR_DEFAULT: "bg-chart-1",
  CHART_BAR_HOVER: "group-hover:bg-chart-2",

  // Progress Bar
  PROGRESS_FILL: "bg-primary",
  PROGRESS_BG: "bg-muted",
}
