"use client"

import { LessonActions } from "@/app/(dashboard)/components/lesson-viewer/LessonActions"
import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
import { LessonDisplay } from "@/app/(dashboard)/components/lesson-viewer/LessonDisplay"
import { LessonInfo } from "@/app/(dashboard)/components/lesson-viewer/LessonInfo"
import { LessonViewerFooter } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerFooter"
import { LessonViewerHeader } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerHeader"
import { LessonViewerMain } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerMain"
import { LessonViewerSidebar } from "@/app/(dashboard)/components/lesson-viewer/LessonViewerSidebar"
import { LessonViewerProvider } from "@/app/(dashboard)/components/lesson-viewer/context/lesson-viewer.context"

export const LessonViewer = {
  Root: LessonViewerProvider,
  Header: LessonViewerHeader,
  Main: LessonViewerMain,
  Sidebar: LessonViewerSidebar,
  Content: LessonContent,
  Footer: LessonViewerFooter,
  Info: LessonInfo,
  Actions: LessonActions,
  Display: LessonDisplay,
}
