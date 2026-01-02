"use client"

import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/app/components/ui/button"
import { TeacherCourseFilters } from "@/app/courses/components/TeacherCourseFilters"
import { TeacherCourseList } from "@/app/courses/components/TeacherCourseList"
import { useTeacherCourses } from "@/app/courses/hooks/useTeacherCourses"

const CourseContent = () => {
  const {
    courses,
    totalCount,
    page,
    hasMore,
    search,
    setSearch,
    status,
    setStatus,
    nextPage,
    prevPage,
  } = useTeacherCourses()

  return (
    <>
      <TeacherCourseFilters
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      <TeacherCourseList
        items={courses}
        totalCount={totalCount}
        page={page}
        hasMore={hasMore}
        onNextPage={nextPage}
        onPrevPage={prevPage}
      />
    </>
  )
}

export default function TeacherCoursesPage() {
  return (
    <div className="w-full p-8 space-y-8 h-full bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Quản lý khóa học</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Tạo, quản lý và xuất bản nội dung giáo dục.
          </p>
        </div>

        <Button asChild className="shadow-sm">
          <Link href="/teacher/courses/create">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Tạo khóa học mới
          </Link>
        </Button>
      </div>
      <Suspense
        fallback={
          <div className="w-full h-64 flex items-center justify-center rounded-xl border border-dashed border-border bg-muted/5">
            <div className="flex flex-col items-center gap-2">
              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-muted-foreground">Đang tải dữ liệu...</p>
            </div>
          </div>
        }
      >
        <CourseContent />
      </Suspense>
    </div>
  )
}
