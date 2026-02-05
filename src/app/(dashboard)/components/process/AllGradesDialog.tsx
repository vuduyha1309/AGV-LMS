"use client"

import getStudentGrades from "@/app/(dashboard)/data/queries/learning_process/get-student-grades.query"
import { EmptyState } from "@/components/shared/empty-state"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useQuery } from "@blitzjs/rpc"
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react"
import { Suspense, useState } from "react"

const GradesTableContent = () => {
  const [page, setPage] = useState(0)
  const PER_PAGE = 8

  // Gọi Query
  const [result] = useQuery(getStudentGrades, { page, perPage: PER_PAGE })

  // 🛠️ FIX LỖI TS: Tạo biến data an toàn.
  // Nếu result là undefined (chưa load), dùng object rỗng mặc định để không bị crash.
  const data = result || {
    items: [],
    totalCount: 0,
    pageCount: 1,
    hasMore: false,
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Bảng điểm */}
      <div className="rounded-md border border-border/50 overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow>
              <TableHead className="w-[40%]">Tên bài tập</TableHead>
              <TableHead className="hidden sm:table-cell w-[30%]">Khóa học</TableHead>
              <TableHead className="w-[15%]">Ngày nộp</TableHead>
              <TableHead className="text-right w-[15%]">Điểm</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4}>
                  <EmptyState
                    variant="assignment"
                    title="Chưa có bài tập nào được chấm điểm."
                    size="sm"
                  />
                </TableCell>
              </TableRow>
            ) : (
              data.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    <span className="line-clamp-1" title={item.title}>
                      {item.title}
                    </span>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-muted-foreground">
                    <span className="line-clamp-1" title={item.courseTitle}>
                      {item.courseTitle}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                    {item.submittedAt
                      ? new Date(item.submittedAt).toLocaleDateString("vi-VN")
                      : "--"}
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge
                      variant="outline"
                      className={
                        item.score >= item.maxScore / 2
                          ? "border-green-200 bg-green-50 text-green-700 hover:bg-green-50"
                          : "border-red-200 bg-red-50 text-red-700 hover:bg-red-50"
                      }
                    >
                      {item.score}/{item.maxScore}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Phân trang */}
      <div className="flex items-center justify-between px-2">
        <div className="text-xs text-muted-foreground">
          Trang {page + 1} / {data.pageCount || 1}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setPage((p) => p + 1)}
            disabled={!data.hasMore}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const AllGradesDialog = ({ open, onOpenChange }: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl rounded-xl">
        <DialogHeader>
          <DialogTitle>Lịch sử điểm số</DialogTitle>
          <DialogDescription>
            Danh sách tất cả bài tập bạn đã hoàn thành và được chấm điểm.
          </DialogDescription>
        </DialogHeader>

        {/* Suspense để hiển thị loading khi fetch data */}
        <Suspense
          fallback={
            <div className="h-[400px] flex items-center justify-center border border-dashed rounded-md bg-muted/5">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          }
        >
          {open && <GradesTableContent />}
        </Suspense>
      </DialogContent>
    </Dialog>
  )
}
