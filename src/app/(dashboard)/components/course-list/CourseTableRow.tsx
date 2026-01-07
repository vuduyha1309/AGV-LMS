"use client"
import { CourseWithCounts } from "@/app/(dashboard)/data/schema"
import { CourseStatusBadge } from "@/app/components/shared/component/StatusBadge"
import { Button } from "@/app/components/ui/button"
import { TableCell, TableRow } from "@/app/components/ui/table"
import { BookOpen, ExternalLink, SquarePen, Users } from "lucide-react"
import Image from "next/image"

interface CourseTableRowProps {
  course: CourseWithCounts
  onEdit?: (id: string) => void
  onView?: (id: string) => void
}

export function CourseTableRow({ course, onEdit, onView }: CourseTableRowProps) {
  const imageUrl = course.imageUrl || "https://picsum.photos/400/225?random=1"

  return (
    <TableRow className="group">
      {/* Course Content */}
      <TableCell className="font-medium ">
        <div className="flex items-center gap-4">
          <div className="h-12 w-20 rounded overflow-hidden shrink-0 border">
            <Image
              src={imageUrl}
              alt={course.title}
              width={80}
              height={48}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold truncate group-hover:text-primary transition-colors cursor-pointer">
              {course.title}
            </p>
            <p className="text-xs text-muted-foreground line-clamp-1">
              {course.description || "Chưa có mô tả"}
            </p>
          </div>
        </div>
      </TableCell>

      {/* Status */}
      <TableCell className="whitespace-nowrap">
        <CourseStatusBadge status={course.status} />
      </TableCell>

      {/* Students - enrollment count */}
      <TableCell className="whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-xs">
          <Users className="h-3 w-3 text-muted-foreground" />
          <span className="font-bold">{course._count.enrollments}</span> sinh viên
        </div>
      </TableCell>

      {/* Lessons */}
      <TableCell className="whitespace-nowrap">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          {course.lessonCount} bài học
        </div>
      </TableCell>

      {/* Actions */}
      <TableCell className="whitespace-nowrap text-right">
        <div className="flex justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-ring/5 rounded-full"
            onClick={() => onEdit?.(course.id)}
          >
            <SquarePen className="h-4 w-4 text-muted-foreground hover:text-primary" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 hover:bg-ring/5 rounded-full"
            onClick={() => onView?.(course.id)}
          >
            <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  )
}
