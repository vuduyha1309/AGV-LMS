import { Eye, LayoutGrid, PanelsTopLeft, Save, Settings } from "lucide-react"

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

// Icons
export const COURSE_EDIT_ICONS = {
  PREVIEW: Eye,
  SAVE: Save,
} as const

// Toast Messages
export const COURSE_EDIT_MESSAGES = {
  UPDATE_SUCCESS: "Cập nhật khóa học thành công!",
  UPDATE_ERROR: "Có lỗi xảy ra khi cập nhật khóa học",
  LOADING_ERROR: "Không thể tải thông tin khóa học",
} as const
