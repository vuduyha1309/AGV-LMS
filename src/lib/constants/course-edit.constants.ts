import { LayoutGrid, PanelsTopLeft, Settings } from "lucide-react"

// Page Labels
export const COURSE_EDIT_LABELS = {
  PAGE_TITLE: "Trình Biên Soạn Chương Trình",
  ACTIVE_PROJECT: "Active Project:",
  PREVIEW_BUTTON: "Xem Trước",
  PUBLISH_BUTTON: "Xuất Bản Thay Đổi",
  SAVING_BUTTON: "Đang lưu...",
} as const

// Tab Configuration
export const COURSE_EDIT_TABS = {
  BASIC: {
    value: "basic",
    label: "Thông Tin",
    icon: PanelsTopLeft,
  },
  CURRICULUM: {
    value: "curriculum",
    label: "Chương Trình",
    icon: LayoutGrid,
  },
  SETTINGS: {
    value: "settings",
    label: "Cấu Hình",
    icon: Settings,
  },
} as const

// Toast Messages
export const COURSE_EDIT_MESSAGES = {
  CREATE_SUCCESS: "Tạo khóa học thành công!",
  CREATE_ERROR: "Có lỗi xảy ra khi tạo khóa học",
  UPDATE_SUCCESS: "Cập nhật khóa học thành công!",
  UPDATE_ERROR: "Có lỗi xảy ra khi cập nhật khóa học",
  LOADING_ERROR: "Không thể tải thông tin khóa học",
} as const
