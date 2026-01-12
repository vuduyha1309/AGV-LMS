"use client"

import { Card } from "@/app/components/ui/card"
import { LogAction, EntityType } from "@prisma/client"
import {
  ArrowUpRight,
  PlusCircle,
  Edit3,
  Trash2,
  LogIn,
  FileText,
  CheckCircle2,
  Activity,
} from "lucide-react"
import Link from "next/link"
import { Route } from "next"
import * as React from "react"

// --- TYPES ---
interface ActivityLog {
  id: string
  action: LogAction
  entityType: EntityType
  createdAt: Date
  metadata: unknown
}

interface QuickCourse {
  id: string
  title: string
  status: string
}

interface RightPanelProps {
  activities: ActivityLog[]
  quickCourses: QuickCourse[]
}

export const RightPanel = ({ activities, quickCourses }: RightPanelProps) => {
  return (
    <div className="col-span-4 lg:col-span-3 space-y-6">
      <Card className="rounded-[22px] p-6 border-none shadow-sm bg-card h-fit">
        {/* Header */}
        <div className="flex flex-row items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-primary" />
            <h3 className="text-base font-semibold text-foreground">Hoạt động gần đây</h3>
          </div>
          <span className="text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors">
            Lịch sử
          </span>
        </div>

        {/* Content List */}
        <div className="space-y-6">
          {activities.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Chưa có hoạt động nào được ghi nhận.
            </p>
          )}

          {activities.map((item, index) => {
            const { icon: Icon, color, label, desc } = getActivityConfig(item)
            const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
              hour: "2-digit",
              minute: "2-digit",
              day: "2-digit",
              month: "2-digit",
            })

            return (
              <div key={item.id} className="flex gap-4 relative">
                {/* Timeline Line */}
                {index !== activities.length - 1 && (
                  <div className="absolute left-[15px] top-8 bottom-[-24px] w-[1px] bg-border/60 border-l border-dashed" />
                )}

                {/* Icon Box */}
                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${color} bg-background shadow-sm`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="space-y-1 pt-0.5">
                  <p className="text-sm font-medium leading-none text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground">
                    {desc} <span className="mx-1 text-border">•</span> {timeString}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* --- 2. CARD: TRUY CẬP NHANH --- */}
      <div className="relative rounded-[22px] p-6 bg-[#0f172a] text-white shadow-lg overflow-hidden">
        {/* Background Star Icon */}
        <div className="absolute -top-2 -right-4 opacity-5 pointer-events-none">
          <StarIcon width={120} height={120} />
        </div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-lg">Truy cập nhanh</h3>
          </div>
          <p className="text-xs text-slate-400 mb-5 leading-relaxed max-w-[80%]">
            Chuyển ngay đến các khóa học đang hoạt động (Published) của bạn.
          </p>

          <div className="space-y-2">
            {quickCourses.length === 0 && (
              <p className="text-xs text-slate-500">Chưa có khóa học nào.</p>
            )}

            {quickCourses.map((course) => (
              <Link
                key={course.id}
                href={`/teacher/courses/${course.id}` as Route}
                className="flex items-center justify-between bg-white/10 p-3 rounded-xl hover:bg-white/20 transition-all border border-white/5"
              >
                <span className="text-sm font-medium line-clamp-1">{course.title}</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function getActivityConfig(log: ActivityLog) {
  const entityName =
    {
      COURSE: "Khóa học",
      LESSON: "Bài học",
      EXAM: "Bài kiểm tra",
      SUBMISSION: "Bài nộp",
      USER: "Tài khoản",
      SYSTEM: "Hệ thống",
    }[log.entityType] || "Mục"

  const action = log.action.toString().toUpperCase()

  switch (action) {
    case "CREATE":
      return {
        icon: PlusCircle,
        color: "border-green-200 text-green-600 bg-green-50",
        label: `Đã tạo mới ${entityName}`,
        desc: "Bạn đã thêm nội dung mới.",
      }
    case "UPDATE":
      return {
        icon: Edit3,
        color: "border-blue-200 text-blue-600 bg-blue-50",
        label: `Cập nhật ${entityName}`,
        desc: "Nội dung đã được chỉnh sửa.",
      }
    case "DELETE":
      return {
        icon: Trash2,
        color: "border-red-200 text-red-600 bg-red-50",
        label: `Đã xóa ${entityName}`,
        desc: "Dữ liệu đã bị xóa.",
      }
    case "LOGIN":
      return {
        icon: LogIn,
        color: "border-purple-200 text-purple-600 bg-purple-50",
        label: "Đăng nhập hệ thống",
        desc: "Phiên làm việc mới bắt đầu.",
      }
    case "SUBMIT":
      return {
        icon: FileText,
        color: "border-orange-200 text-orange-600 bg-orange-50",
        label: "Nộp bài tập",
        desc: "Sinh viên vừa nộp bài.",
      }
    case "GRADE":
      return {
        icon: CheckCircle2,
        color: "border-indigo-200 text-indigo-600 bg-indigo-50",
        label: "Đã chấm điểm",
        desc: "Hoàn tất đánh giá.",
      }
    default:
      return {
        icon: Activity,
        color: "border-gray-200 text-gray-600 bg-gray-50",
        label: "Hoạt động khác",
        desc: `Thao tác ${log.action} trên ${entityName}`,
      }
  }
}

function StarIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  )
}
