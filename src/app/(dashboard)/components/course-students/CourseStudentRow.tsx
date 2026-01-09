"use client"

import { CourseStudentResult, DerivedEnrollmentStatus } from "@/app/(dashboard)/data/schema"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import { Button } from "@/app/components/ui/button"
import { ENROLLMENT_STATUS } from "@/lib/constants"
import { Ellipsis, Mail, Search } from "lucide-react"

interface CourseStudentRowProps {
  student: CourseStudentResult
}

function getStatusBadge(status: DerivedEnrollmentStatus) {
  switch (status) {
    case ENROLLMENT_STATUS.ACTIVE_ONLY.value:
      return (
        <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-wider">
          {ENROLLMENT_STATUS.ACTIVE_ONLY.label}
        </Badge>
      )
    case ENROLLMENT_STATUS.COMPLETED.value:
      return (
        <Badge
          variant="secondary"
          className="text-[9px] font-bold uppercase tracking-wider bg-chart-1/10 text-chart-1"
        >
          {ENROLLMENT_STATUS.COMPLETED.label}
        </Badge>
      )
  }
}

export function CourseStudentRow({ student }: CourseStudentRowProps) {
  const initial = student.studentName?.charAt(0).toUpperCase() ?? "S"
  const formattedDate = new Date(student.enrollmentDate).toLocaleDateString("vi-VN")

  return (
    <tr className="hover:bg-muted/50 border-b transition-colors group">
      {/* Student Info */}
      <td className="p-3 align-middle whitespace-nowrap">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={student.studentImage ?? ""} />
            <AvatarFallback className="bg-muted text-muted-foreground font-bold">
              {initial}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-bold text-foreground">
              {student.studentName ?? "Chưa đặt tên"}
            </p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
              Mã: {student.studentCode}
            </p>
          </div>
        </div>
      </td>

      {/* Join Date */}
      <td className="p-3 align-middle whitespace-nowrap text-sm text-muted-foreground font-medium">
        {formattedDate}
      </td>

      {/* Progress */}
      <td className="p-3 align-middle whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 w-24 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${student.progress}%` }}
            />
          </div>
          <span className="text-[10px] font-bold text-foreground">{student.progress}%</span>
        </div>
      </td>

      {/* Status */}
      <td className="p-3 align-middle whitespace-nowrap">{getStatusBadge(student.status)}</td>

      {/* Actions */}
      <td className="p-3 align-middle whitespace-nowrap text-right">
        <div className="flex items-center justify-end gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Search className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Mail className="h-4 w-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Ellipsis className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>
      </td>
    </tr>
  )
}
