"use client"

import { ProgressBar, TimeAgoBadge } from "@/app/(dashboard)/components/students/StudentStats"
import resendVerificationMutation from "@/app/(dashboard)/data/mutations/resend-verification.mutation"
import resetPasswordMutation from "@/app/(dashboard)/data/mutations/reset-studentpassword.mutation"
import { Avatar, AvatarFallback, AvatarImage } from "@/app/components/ui/avatar"
import { Badge } from "@/app/components/ui/badge"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/app/components/ui/tooltip"
import type { StudentListResult } from "@/students/students.schemas"
import { useMutation } from "@blitzjs/rpc"
import { ChartSpline, CheckCircle2, Clock, Loader2, Mail, Send } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { toast } from "sonner"

interface StudentRowProps {
  student: StudentListResult
  currentTab: "MINE" | "ALL"
}

// eslint-disable-next-line max-lines-per-function
export const StudentRow = ({ student, currentTab }: StudentRowProps) => {
  const [resetPassword, { isPending: isResetting }] = useMutation(resetPasswordMutation)
  const [resendVerification, { isPending: isResending }] = useMutation(resendVerificationMutation)

  const isLoading = isResetting || isResending

  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const canManage = student.isMyStudent || student.isCreatedByMe

  const handleEmailClick = async () => {
    if (!canManage) {
      toast.error("Bạn chỉ có thể gửi email cho sinh viên trong khóa học của mình hoặc do bạn tạo.")
      return
    }

    if (student.status === "PENDING") {
      if (confirm(`Gửi lại email kích hoạt tài khoản cho ${student.name}?`)) {
        try {
          await resendVerification({ studentId: student.id })
          toast.success("Đã gửi lại email kích hoạt thành công!")
        } catch (error) {
          toast.error("Gửi email thất bại.")
        }
      }
    } else {
      if (confirm(`Bạn có muốn reset mật khẩu và gửi email mới cho ${student.name}?`)) {
        try {
          await resetPassword({ studentId: student.id })
          toast.success("Đã gửi email thành công!")
        } catch (error) {
          toast.error("Gửi email thất bại.")
        }
      }
    }
  }

  // Helper render status
  const renderStatus = (status?: string) => {
    if (status === "ACTIVE") {
      return (
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none gap-1 pl-2 pr-3 py-1">
          <CheckCircle2 size={14} /> Hoạt động
        </Badge>
      )
    }
    if (status === "PENDING") {
      return (
        <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100 border-none gap-1 pl-2 pr-3 py-1">
          <Clock size={14} /> Chờ kích hoạt
        </Badge>
      )
    }
    return <Badge variant="secondary">Không xác định</Badge>
  }

  return (
    <tr className="group hover:bg-muted/50 transition-colors border-b border-border last:border-0">
      {/* 1. Student Info */}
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

      {/* 2. Join Date */}
      <td className="p-6 text-muted-foreground font-medium text-sm">
        {isMounted
          ? student.joinDate
            ? new Date(student.joinDate).toLocaleDateString("vi-VN", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
              })
            : "--"
          : "--"}
      </td>

      {/* 3. Progress  */}
      {currentTab === "MINE" && (
        <td className="p-6">
          <ProgressBar progress={student.avgProgress} />
        </td>
      )}

      {/* 4. Activity/Status */}
      <td className="p-6">
        {currentTab === "MINE" ? (
          <TimeAgoBadge date={student.lastActive} />
        ) : (
          renderStatus(student.status)
        )}
      </td>

      {/* 5. Actions */}
      <td className="p-6 text-right">
        <div className="flex items-center justify-end gap-2 transition-opacity">
          {student.isMyStudent && (
            <Link
              href={`/teacher/students/${student.id}`}
              className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-full transition-colors"
            >
              <ChartSpline className="h-4 w-4" />
            </Link>
          )}

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleEmailClick}
                  disabled={isLoading || !canManage}
                  className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                    canManage
                      ? "text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer"
                      : "text-muted-foreground/30 cursor-not-allowed"
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : student.status === "PENDING" ? (
                    <Send className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {!canManage
                    ? "Không thuộc quyền quản lý"
                    : student.status === "PENDING"
                    ? "Gửi lại mail kích hoạt"
                    : "Gửi lại mật khẩu"}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </td>
    </tr>
  )
}
