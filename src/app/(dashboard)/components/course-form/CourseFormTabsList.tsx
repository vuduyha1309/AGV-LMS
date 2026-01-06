"use client"

import { TabsList, TabsTrigger } from "@/app/components/ui/tabs"
import { LayoutGrid, PanelsTopLeft, Settings } from "lucide-react"

export default function CourseFormTabsList() {
  return (
    <TabsList className="h-9 bg-background border p-1 rounded-2xl shadow-sm mb-6 w-fit">
      <TabsTrigger value="basic" className="px-10 data-[state=active]:bg-background">
        <PanelsTopLeft size={18} className="mr-2" />
        Thông Tin Cơ Bản
      </TabsTrigger>
      <TabsTrigger value="curriculum" className="px-10 data-[state=active]:bg-background">
        <LayoutGrid size={18} className="mr-2" />
        Chương Trình Học
      </TabsTrigger>
      <TabsTrigger value="settings" className="px-10 data-[state=active]:bg-background">
        <Settings size={18} className="mr-2" />
        Cấu hình
      </TabsTrigger>
    </TabsList>
  )
}
