import {
  Bell,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react"

export const SIDEBAR_ITEMS = {
  platform: [
    { title: "Bảng điều khiển", url: "/dashboard", icon: LayoutDashboard },
    {
      title: "Khóa học",
      icon: BookOpen,
      items: [
        { title: "Tất cả khóa học", url: "/teacher/courses" },
        { title: "Tạo mới", url: "/teacher/courses/create" },
      ],
    },
    { title: "Sinh viên", url: "/teacher/students", icon: Users, badge: "Mới" },
    { title: "Bài tập", url: "/teacher/assignment", icon: FileText, badge: "12" },
    { title: "Lịch trình", url: "/teacher/schedule", icon: Calendar },
  ],
  system: [
    { title: "Thông báo", url: "/teacher/notifications", icon: Bell, badge: "3" },
    { title: "Cài đặt", url: "/teacher/settings", icon: Settings },
  ],
}
export const STUDENT_SIDEBAR_ITEMS = {
  platform: [
    {
      title: "Bảng điều khiển",
      url: "/student/dashboard",
      icon: LayoutDashboard,
    },
    {
      title: "Khóa học của tôi",
      url: "/student/my-courses",
      icon: BookOpen,
    },
    {
      title: "Bài tập",
      url: "/student/assignments",
      icon: FileText,
      badge: "3",
    },
    {
      title: "Tiến độ học tập",
      url: "/student/progress",
      icon: GraduationCap,
    },
    {
      title: "Lịch trình",
      url: "/student/schedule",
      icon: Calendar,
    },
  ],
  system: [
    {
      title: "Thông báo",
      url: "/student/notifications",
      icon: Bell,
      badge: "3",
    },
    {
      title: "Cài đặt",
      url: "/student/settings",
      icon: Settings,
    },
  ],
}

export const SETTINGS_CONFIG = {
  duration: {
    label: "THỜI LƯỢNG",
    placeholder: "ví dụ: 4 tuần, 20 giờ",
  },
  maxStudents: {
    label: "SỐ SINH VIÊN TỐI ĐA",
    placeholder: "100",
  },
  price: {
    label: "GIÁ (USD)",
    placeholder: "0",
  },
  imageUrl: {
    label: "URL HÌNH THU NHỎ",
    placeholder: "https://picsum.photos/400/225",
  },
  autoEnroll: {
    label: "Tự động đăng ký",
    desc: "Cho phép sinh viên đăng ký tự động.",
  },
  prerequisites: {
    label: "Logic tiên quyết",
    desc: "Yêu cầu hoàn thành khóa học trước đó.",
  },
}
