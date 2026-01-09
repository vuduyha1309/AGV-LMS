"use client"

import { Card } from "@/app/components/ui/card"
import { Badge } from "@/app/components/ui/badge"
import { Clock, ArrowUpRight } from "lucide-react"
import Link from "next/link"
import { Route } from "next"
import * as React from "react"

// --- TYPES ---
interface Assignment {
  id: string
  title: string
  deadline: Date | null
  assignmentStatus: string
  course: {
    title: string
  }
}

interface QuickCourse {
  id: string
  title: string
  status: string
}

interface RightPanelProps {
  assignments: Assignment[]
  quickCourses: QuickCourse[]
}

export const RightPanel = ({ assignments, quickCourses }: RightPanelProps) => {
  return (
    <div className="col-span-4 lg:col-span-3 space-y-6">
      {/* --- 1. CARD: HẠN CHỐT SẮP TỚI --- */}
      <Card className="rounded-[22px] p-6 border-none shadow-sm bg-card h-fit">
        {/* Header */}
        <div className="flex flex-row items-center justify-between mb-6">
          <h3 className="text-base font-semibold text-foreground">Hạn chốt sắp tới</h3>
          <Link
            href={"/teacher/assignments" as Route}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
          >
            Xem tất cả
          </Link>
        </div>

        {/* Content List */}
        <div className="space-y-5">
          {assignments.length === 0 && (
            <p className="text-sm text-muted-foreground text-center py-4">
              Không có bài tập nào sắp đến hạn.
            </p>
          )}

          {assignments.map((item, index) => {
            const styles = getPriorityStyles(index)

            return (
              <div key={item.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-start gap-3">
                  <div className={`w-1 h-10 rounded-full ${styles.indicator}`} />

                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none text-foreground group-hover:text-primary transition-colors line-clamp-1">
                      {item.title}
                    </p>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="mr-1.5 h-3 w-3" />
                      {item.deadline ? (
                        <span>
                          {new Date(item.deadline).toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                          <span className="mx-1">•</span>
                          {new Date(item.deadline).toLocaleDateString("vi-VN", {
                            day: "2-digit",
                            month: "2-digit",
                          })}
                        </span>
                      ) : (
                        "Không có hạn"
                      )}
                    </div>
                  </div>
                </div>

                {/* Badge Trạng thái */}
                <Badge
                  variant="outline"
                  className={`text-[10px] px-2 py-0.5 h-6 border-none ${styles.badge}`}
                >
                  {styles.label}
                </Badge>
              </div>
            )
          })}
        </div>
      </Card>

      {/* --- 2. CARD: TRUY CẬP NHANH --- */}
      {/* Sử dụng màu tối (Slate-900 hoặc custom hex từ ảnh) để nổi bật */}
      <div className="relative rounded-[22px] p-6 bg-[#0f172a] text-white shadow-lg overflow-hidden">
        {/* Background Star Icon (Trang trí) */}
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

// --- Helper: Get Styles based on Index (Giả lập Ưu tiên) ---
function getPriorityStyles(index: number) {
  if (index === 0) {
    return {
      indicator: "bg-red-500",
      badge: "bg-red-100 text-red-600 hover:bg-red-200",
      label: "ƯU TIÊN",
    }
  }
  if (index === 1) {
    return {
      indicator: "bg-blue-500",
      badge: "bg-blue-100 text-blue-600 hover:bg-blue-200",
      label: "ĐANG CHỜ",
    }
  }
  return {
    indicator: "bg-orange-500",
    badge: "bg-orange-100 text-orange-600 hover:bg-orange-200",
    label: "ĐÃ LÊN LỊCH",
  }
}

// SVG Component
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
