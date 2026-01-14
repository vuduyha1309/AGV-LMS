"use client"

import { useState } from "react"
import { useQuery } from "@blitzjs/rpc"
import { Loader2, History } from "lucide-react"
import getFullActivities from "@/app/(dashboard)/data/queries/dashboard/get-full-activities.query"
import { getActivityConfig } from "@/lib/helpers/activity-helper"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/app/components/ui/dialog"
import { ScrollArea } from "@/app/components/ui/scroll-area"

export const ActivityHistoryModal = () => {
  const [isOpen, setIsOpen] = useState(false)

  const [activities, { isLoading }] = useQuery(getFullActivities, null, {
    enabled: isOpen,
    suspense: false,
  })

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <span className="text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors hover:underline">
          Lịch sử
        </span>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[600px] flex flex-col h-[80vh]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <History className="w-5 h-5 text-primary" />
            Lịch sử hoạt động
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="flex-1 mt-2 pr-4 -mr-4">
          <div className="space-y-6 pr-2 pb-4">
            {isLoading && (
              <div className="flex justify-center py-10 text-muted-foreground">
                <Loader2 className="w-6 h-6 animate-spin mr-2" /> Đang tải dữ liệu...
              </div>
            )}

            {!isLoading && activities && activities.length === 0 && (
              <p className="text-center text-muted-foreground py-10">Chưa có dữ liệu lịch sử.</p>
            )}

            {!isLoading &&
              activities &&
              activities.map((item, index) => {
                const { icon: Icon, color, label, desc } = getActivityConfig(item)

                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const meta = item.metadata as any
                const detailText = meta?.description || meta?.title || meta?.targetEmail || desc

                const timeString = new Date(item.createdAt).toLocaleString("vi-VN", {
                  hour: "2-digit",
                  minute: "2-digit",
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                })

                return (
                  <div key={item.id} className="flex gap-4 relative group">
                    {index !== activities.length - 1 && (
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
                        <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                          {timeString}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{detailText}</p>
                    </div>
                  </div>
                )
              })}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
