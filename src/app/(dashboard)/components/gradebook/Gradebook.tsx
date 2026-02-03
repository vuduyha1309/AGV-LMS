"use client"

import { GradebookHeader } from "@/app/(dashboard)/components/gradebook/GradebookHeader"
import { GradebookList } from "@/app/(dashboard)/components/gradebook/GradebookList"
import { GradebookStats } from "@/app/(dashboard)/components/gradebook/GradebookStats"
import { GradebookProvider } from "@/app/(dashboard)/components/gradebook/context/gradebook.context"

export const Gradebook = {
  Root: GradebookProvider,
  Header: GradebookHeader,
  Stats: GradebookStats,
  List: GradebookList,
}
