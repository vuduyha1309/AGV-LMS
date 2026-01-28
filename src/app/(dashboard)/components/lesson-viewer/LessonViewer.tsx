"use client"

import { LessonContent } from "@/app/(dashboard)/components/lesson-viewer/LessonContent"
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
}
