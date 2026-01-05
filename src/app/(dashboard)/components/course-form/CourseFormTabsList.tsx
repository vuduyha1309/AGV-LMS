"use client"

import { TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { cn } from "@/lib/utils"
import { LayoutGrid, LucideIcon, PanelsTopLeft, Settings } from "lucide-react"

interface TabItemProps {
  value: string
  icon: LucideIcon
  label: string
}

function TabItem({ value, icon: Icon, label }: TabItemProps) {
  return (
    <TabsTrigger
      value={value}
      className={cn(
        "relative inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 transition-all",
        "text-[10px] font-black uppercase tracking-widest",
        "text-muted-foreground hover:text-foreground data-[state=active]:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:shadow-sm",
        "md:px-10"
      )}
    >
      <Icon className="h-4 w-4" />
      <span className="hidden sm:inline">{label}</span> <span className="sm:hidden">{label}</span>
    </TabsTrigger>
  )
}

export default function CourseFormTabsList() {
  return (
    <div className="w-full overflow-x-auto pb-2 no-scrollbar">
      <TabsList className="group-data-horizontal/tabs:h-9 group-data-vertical/tabs:rounded-2xl data-[variant=line]:rounded-none group/tabs-list text-muted-foreground w-fit items-center justify-center group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col bg-white border p-1.5 rounded-2xl shadow-sm inline-flex">
        <TabItem value="basic" icon={PanelsTopLeft} label="Thông Tin Cơ Bản" />
        <TabItem value="curriculum" icon={LayoutGrid} label="Chương Trình Học" />
        <TabItem value="settings" icon={Settings} label="Cấu hình" />
      </TabsList>
    </div>
  )
}
