"use client"

import { Mail, ChartSpline, Loader2 } from "lucide-react"
import Link from "next/link"
import { Route } from "next"
import { useMutation } from "@blitzjs/rpc"
import { toast } from "sonner"

import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { ProgressBar, TimeAgoBadge } from "@/app/(dashboard)/components/students/StudentStats"
import type { StudentListResult } from "@/students/students.schemas"
import resetPasswordMutation from "@/app/(dashboard)/data/mutations/reset-studentpassword.mutation"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/components/ui/tooltip"

export const StudentRow = ({ student }: { student: StudentListResult }) => {
  const [resetPassword, { isPending: isLoading }] = useMutation(resetPasswordMutation)

  const handleEmailClick = async () => {
    if (!student.isMyStudent) {
      toast.error("Bạn chỉ có thể gửi email cho sinh viên trong khóa học của mình.")
      return
    }

    if (confirm(`Bạn có muốn reset mật khẩu và gửi email mới cho ${student.name}?`)) {
      try {
        const newPass = await resetPassword({ studentId: student.id })
        toast.success("Đã gửi email thành công!", {
          description: `Mật khẩu mới: ${newPass}`,
        })
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : "Đã có lỗi xảy ra"
        toast.error("Lỗi gửi email: " + errorMessage)
      }
    }
  }

  return (
    <tr className="group hover:bg-muted/50 transition-colors border-b border-border last:border-0">
      <td className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-10 w-10 border border-border">
            <AvatarImage src={student.image || ""} />
            <AvatarFallback className="bg-muted text-muted-foreground font-bold">
              {student.name ? student.name.charAt(0).toUpperCase() : "S"}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5">
            <span className="font-semibold text-foreground text-sm">
              {student.name || "Chưa đặt tên"}
            </span>
            <span className="text-xs text-muted-foreground">{student.email}</span>
          </div>
        </div>
      </td>
      <td className="p-6 text-muted-foreground font-medium">
        {student.joinDate
          ? new Date(student.joinDate).toLocaleDateString("vi-VN", {
              year: "numeric",
              month: "2-digit",
              day: "2-digit",
            })
          : "--"}
      </td>
      <td className="p-6">
        <ProgressBar progress={student.avgProgress} />
      </td>
      <td className="p-6">
        <TimeAgoBadge date={student.lastActive} />
      </td>
      <td className="p-6 text-right">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={`/teacher/students/${student.id}` as Route}
            className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors flex items-center justify-center"
            title="Xem chi tiết tiến độ"
          >
            <ChartSpline className="h-4 w-4" />
          </Link>

          {/* Nút Mail kiêm Reset Password */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleEmailClick}
                  disabled={isLoading || !student.isMyStudent}
                  className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                    student.isMyStudent
                      ? "text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer"
                      : "text-muted-foreground/30 cursor-not-allowed"
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {student.isMyStudent
                    ? "Gửi lại mật khẩu qua Email"
                    : "Sinh viên này không thuộc khóa học của bạn"}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </td>
    </tr>
  )
}
