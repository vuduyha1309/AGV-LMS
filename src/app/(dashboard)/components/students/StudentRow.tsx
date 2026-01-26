"use client"

import { ProgressBar, TimeAgoBadge } from "@/app/(dashboard)/components/students/StudentStats"
import type { StudentListResult } from "@/app/(dashboard)/data/schema/students.schemas"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DATE_CONFIG,
  STUDENT_MESSAGES,
  STUDENT_STATUS_CONFIG,
} from "@/lib/constants/student.constants"
import { useStudentActions } from "@/lib/hooks/student/useStudentActions"
import { UserStatus } from "@prisma/client"
import { ChartSpline, CheckCircle2, Clock, Loader2, Mail, Send } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

interface StudentRowProps {
  student: StudentListResult
  currentTab: "MINE" | "ALL"
}

const StatusBadge = ({ status }: { status?: string }) => {
  const config = STUDENT_STATUS_CONFIG[status || ""] || STUDENT_STATUS_CONFIG.UNKNOWN
  const Icon =
    status === UserStatus.ACTIVE ? CheckCircle2 : status === UserStatus.PENDING ? Clock : null

  return (
    <Badge className={`gap-1 pl-2 pr-3 py-1 ${config.className}`}>
      {Icon && <Icon size={14} />}
      {config.label}
    </Badge>
  )
}

export const StudentRow = ({ student, currentTab }: StudentRowProps) => {
  const { handleEmailClick, isLoading, canManage } = useStudentActions(student)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <tr className="group hover:bg-muted/50 transition-colors border-b border-border last:border-0">
      <td className="p-6">
        <div className="flex items-center gap-4">
          <Avatar className="h-10 w-10 border border-border shrink-0">
            <AvatarImage src={student.image || ""} />
            <AvatarFallback className="bg-muted text-muted-foreground font-bold">
              {student.name ? student.name.charAt(0).toUpperCase() : "S"}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5 overflow-hidden">
            <span
              className="font-semibold text-foreground text-sm truncate max-w-[200px]"
              title={student.name || ""}
            >
              {student.name || STUDENT_MESSAGES.UNKNOWN_NAME}
            </span>
            <span
              className="text-xs text-muted-foreground truncate max-w-[200px]"
              title={student.email || ""}
            >
              {student.email}
            </span>
          </div>
        </div>
      </td>

      <td className="p-6 text-muted-foreground font-medium text-sm whitespace-nowrap">
        {isMounted && student.joinDate
          ? new Date(student.joinDate).toLocaleDateString(DATE_CONFIG.LOCALE, DATE_CONFIG.OPTIONS)
          : STUDENT_MESSAGES.UNKNOWN_DATE}
      </td>

      {currentTab === "MINE" && (
        <td className="p-6">
          <ProgressBar progress={student.avgProgress} />
        </td>
      )}

      <td className="p-6">
        {currentTab === "MINE" ? (
          <TimeAgoBadge date={student.lastActive} />
        ) : (
          <StatusBadge status={student.status} />
        )}
      </td>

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
                  ) : student.status === UserStatus.PENDING ? (
                    <Send className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>
                  {!canManage
                    ? STUDENT_MESSAGES.NO_ACCESS_TOOLTIP
                    : student.status === UserStatus.PENDING
                    ? STUDENT_MESSAGES.RESEND.TOOLTIP
                    : STUDENT_MESSAGES.RESET_PASSWORD.TOOLTIP}
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </td>
    </tr>
  )
}
