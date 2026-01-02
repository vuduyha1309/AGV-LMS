"use client"

import { cn } from "@/lib/utils"
import { LayoutGrid, LucideIcon, PanelsTopLeft, Settings } from "lucide-react"
import { TabsList, TabsTrigger } from "src/app/components/ui/tabs"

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
      <TabsList className="bg-muted/20 border p-1.5 rounded-3xl w-full">
        <TabItem value="basic" icon={PanelsTopLeft} label="Thông Tin Cơ Bản" />
        <TabItem value="curriculum" icon={LayoutGrid} label="Chương Trình Học" />
        <TabItem value="settings" icon={Settings} label="Cấu hình" />
      </TabsList>
    </div>
  )
}
