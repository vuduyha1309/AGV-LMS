"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useActivityHistory } from "@/lib/hooks/dashboard/useActivityHistory"
import { FormattedActivity } from "@/lib/types/activity.types"
import { ChevronLeft, ChevronRight, History, Loader2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

const ActivityRow = ({ item, isLast }: { item: FormattedActivity; isLast: boolean }) => {
  const { icon: Icon, color, label, timeString, detailText } = item

  return (
    <div className="flex gap-4 relative group">
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-[-24px] w-[1px] bg-border group-hover:bg-primary/30 transition-colors" />
      )}

      <div
        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${color} bg-background shadow-sm`}
      >
        <Icon className="h-5 w-5" />
      </div>

      <div className="space-y-1 pt-1 flex-1">
        <div className="flex justify-between items-start">
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full whitespace-nowrap ml-2">
            {timeString}
          </span>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">{detailText}</p>
      </div>
    </div>
  )
}

export const ActivityHistoryModal = () => {
  const [isOpen, setIsOpen] = useState(false)

  const { activities, pagination, isLoading, nextPage, prevPage } = useActivityHistory(isOpen)

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <span className="text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors hover:underline">
          Lịch sử
        </span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px] flex flex-col h-[85vh]">
        <DialogHeader className="pb-2 border-b border-border/40">
          <DialogTitle className="flex items-center gap-2 text-xl">
            <History className="w-5 h-5 text-primary" />
            Lịch sử hoạt động
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 pr-4 -mr-4">
          <div className="space-y-6 pr-2 py-4 h-full">
            {isLoading && activities.length === 0 ? (
              <div className="flex flex-col justify-center items-center py-20 text-muted-foreground">
                <Loader2 className="w-8 h-8 animate-spin mb-2 text-primary" />
                <span className="text-sm">Đang tải dữ liệu...</span>
              </div>
            ) : activities.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center h-full">
                <div className="relative w-24 h-24 mb-4 opacity-60">
                  <Image
                    src="/Group 62480-1.svg"
                    alt="No History"
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-base font-semibold">Chưa có dữ liệu</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Chưa ghi nhận hoạt động nào gần đây.
                </p>
              </div>
            ) : (
              activities.map((item, index) => (
                <ActivityRow key={item.id} item={item} isLast={index === activities.length - 1} />
              ))
            )}
          </div>
        </ScrollArea>

        <div className="pt-4 border-t border-border/40 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Trang <span className="font-bold text-foreground">{pagination.currentPage}</span> /{" "}
            {pagination.totalPages || 1}
            <span className="ml-2 opacity-60">({pagination.totalCount} hoạt động)</span>
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={prevPage}
              disabled={!pagination.hasPrev || isLoading}
              className="h-8 w-8 p-0"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={nextPage}
              disabled={!pagination.hasNext || isLoading}
              className="h-8 w-8 p-0"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
