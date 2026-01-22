"use client"

import { Badge } from "@/app/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select"
import { ArrowLeft, BookOpen } from "lucide-react"
import Link from "next/link"

interface StudentDetailHeaderProps {
  studentName: string | null | undefined
  currentCourseTitle: string | undefined
  grade: string
  courses: { id: string; title: string }[]
  selectedCourseId: string
  onCourseChange: (value: string) => void
  isEmpty: boolean
}

export const StudentDetailHeader = ({
  studentName,
  currentCourseTitle,
  grade,
  courses,
  selectedCourseId,
  onCourseChange,
  isEmpty,
}: StudentDetailHeaderProps) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      {/* Left Side: Back Link & Title */}
      <div className="flex flex-row items-start gap-4">
        <Link
          href="/teacher/students"
          className="group flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mt-1.5"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Quay lại
        </Link>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Tiến độ học tập</h1>
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            {studentName}
            {currentCourseTitle && (
              <>
                <span className="mx-1 text-muted-foreground/50">|</span>
                {currentCourseTitle}
              </>
            )}
          </p>
        </div>
      </div>

      {/* Right Side: Select Course & Badge */}
      <div className="flex items-center gap-3">
        {!isEmpty && (
          <Select value={selectedCourseId} onValueChange={onCourseChange}>
            <SelectTrigger className="w-[280px] bg-white border-border shadow-sm h-10 rounded-lg">
              <div className="flex items-center gap-2 truncate">
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                <SelectValue placeholder="Chọn khóa học" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {courses.map((course) => (
                <SelectItem key={course.id} value={course.id}>
                  {course.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Badge
          variant="secondary"
          className="px-4 py-2 text-sm font-medium bg-white shadow-sm border border-border text-foreground h-10 flex items-center"
        >
          <span
            className={`w-2 h-2 rounded-full mr-2 inline-block ${
              grade === "Mới bắt đầu" || grade === "Chưa xếp loại" ? "bg-blue-400" : "bg-primary"
            }`}
          />
          {grade}
        </Badge>
      </div>
    </div>
  )
}
