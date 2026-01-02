"use client"

import Link from "next/link"
import { CourseStatus } from "@prisma/client" // Import Enum từ Prisma
import { CourseStatusBadge } from "./CourseStatusBadge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// 1. ĐỊNH NGHĨA TYPE CHUẨN (Thay vì dùng any)
type CourseItem = {
  id: string
  title: string
  description: string | null
  imageUrl: string | null
  status: CourseStatus
  updatedAt: Date
  _count: {
    enrollments: number
    modules: number
  }
}

type TeacherCourseListProps = {
  items: CourseItem[] // Sử dụng Type vừa định nghĩa
  totalCount: number
  page: number
  hasMore: boolean
  onNextPage: () => void
  onPrevPage: () => void
}

// 2. TÁCH COMPONENT CON (Để giảm số dòng cho Component chính)
const CourseRow = ({ course }: { course: CourseItem }) => (
  <div className="flex items-center justify-between p-5 hover:bg-muted/20 transition-colors group">
    {/* Cột 1: Thông tin */}
    <div className="flex items-center gap-5 flex-1 min-w-0">
      <div className="w-32 h-20 rounded-md bg-muted overflow-hidden flex-shrink-0 relative border border-border">
        {course.imageUrl ? (
          <img src={course.imageUrl} alt={course.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-muted-foreground/50">
            <span className="text-[10px]">No Image</span>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-1 min-w-0 pr-6">
        <Link
          href={`/dashboard/teacher/courses/${course.id}`}
          className="font-bold text-foreground hover:text-primary transition-colors truncate"
        >
          {course.title}
        </Link>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {course.description || "Chưa có mô tả."}
        </p>
      </div>
    </div>

    {/* Cột 2: Các chỉ số */}
    <div className="hidden md:flex items-center gap-10 shrink-0">
      <div className="w-24 flex justify-center">
        <CourseStatusBadge status={course.status} />
      </div>
      <div className="w-32 flex items-center gap-2 text-sm text-muted-foreground">
        {course._count.enrollments} HV
      </div>
      <div className="w-24 flex items-center gap-2 text-sm text-muted-foreground">
        {course._count.modules} bài
      </div>
      <div className="flex gap-1 w-[70px] justify-end">
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
        >
          <Link href={`/dashboard/teacher/courses/${course.id}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </Link>
        </Button>
      </div>
    </div>
  </div>
)

// 3. COMPONENT CHÍNH (Giờ đã ngắn gọn hơn)
export const TeacherCourseList = ({
  items,
  totalCount,
  page,
  hasMore,
  onNextPage,
  onPrevPage,
}: TeacherCourseListProps) => {
  return (
    <Card className="overflow-hidden border-border shadow-sm">
      {/* Header Bảng */}
      <div className="grid grid-cols-1 md:flex gap-4 px-6 py-4 border-b border-border bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        <div className="flex-1">Nội dung khóa học</div>
        <div className="hidden md:flex gap-10 shrink-0 items-center">
          <div className="w-24 text-center">Trạng thái</div>
          <div className="w-32">Số người đăng ký</div>
          <div className="w-24">Bài học</div>
          <div className="w-[70px] text-right">Thao tác</div>
        </div>
      </div>

      {/* Body Bảng */}
      <CardContent className="p-0">
        <div className="divide-y divide-border">
          {items.map((course) => (
            <CourseRow key={course.id} course={course} />
          ))}

          {items.length === 0 && (
            <div className="py-12 text-center text-muted-foreground text-sm">
              Không tìm thấy dữ liệu phù hợp.
            </div>
          )}
        </div>
      </CardContent>

      {/* Footer: Phân trang */}
      <CardFooter className="px-6 py-4 border-t border-border flex items-center justify-between bg-muted/10">
        <span className="text-sm text-muted-foreground">
          Hiển thị <span className="font-medium text-foreground">{items.length}</span> /{" "}
          {totalCount} kết quả
        </span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onPrevPage} disabled={page === 0}>
            Trước
          </Button>
          <Button variant="outline" size="sm" onClick={onNextPage} disabled={!hasMore}>
            Sau
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
