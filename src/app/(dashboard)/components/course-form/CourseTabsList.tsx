"use client"

import { TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CREATE_COURSE_CONSTANTS } from "@/lib/constants/create-course.constants"
import { LayoutGrid, PanelsTopLeft, Settings } from "lucide-react"

export default function CourseFormTabsList() {
  return (
    <TabsList className="h-9 bg-background border p-1 rounded-2xl shadow-sm mb-6 w-fit">
      <TabsTrigger value="basic" className="px-10 data-[state=active]:bg-background">
        <PanelsTopLeft size={16} className="mr-2" />
        {CREATE_COURSE_CONSTANTS.TABS.BASIC.LABEL}
      </TabsTrigger>
      <TabsTrigger value="curriculum" className="px-10 data-[state=active]:bg-background">
        <LayoutGrid size={16} className="mr-2" />
        {CREATE_COURSE_CONSTANTS.TABS.CURRICULUM.LABEL}
      </TabsTrigger>
      <TabsTrigger value="settings" className="px-10 data-[state=active]:bg-background">
        <Settings size={16} className="mr-2" />
        {CREATE_COURSE_CONSTANTS.TABS.SETTINGS.LABEL}
      </TabsTrigger>
    </TabsList>
  )
}
